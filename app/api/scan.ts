'use server'

import {auth} from "@/lib/auth";
import {headers} from "next/headers";
import path from "node:path";
import {mkdir, writeFile} from "fs/promises";
import {db} from "@/src/db";
import {scan} from "@/src/db/scan";
import {cacheTag, updateTag} from "next/cache";
import {ReadonlyHeaders} from "next/dist/server/web/spec-extension/adapters/headers";
import {and, eq} from "drizzle-orm";

const FASTAPI_URL = process.env.FASTAPI_URL ?? "http://127.0.0.1:8000";

type Prediction = {
    model: string;
    verdict: "normal" | "pneumonia";
    score: number;
    pneumonia_probability: number;
};

export async function addScan(formData: Exclude<{
    usedModel: string,
    ownerPatient: number,
}, typeof scan.$inferInsert>, file: File) {

    const sessions = await auth.api.getSession(
        {
            headers: await headers()
        }
    )

    if (sessions?.session == null) {
        return {
            error: "You must be signed in to add a scan"
        }
    }

    try {
        if (!file) return {error: "No file uploaded"};

        const predictionForm = new FormData();
        predictionForm.append("model", formData.usedModel);
        predictionForm.append("file", file, file.name);

        const response = await fetch(
            `${FASTAPI_URL}/predict?model=${encodeURIComponent(formData.usedModel)}`,
            {
                method: "POST",
                body: predictionForm,
                cache: "no-store"
            },
        );

        const body = await response.json().catch(() => null) as Prediction
        | {
            detail?: string
        } | null;

        if (!response.ok) {
            const detail = body && "detail" in body ? body.detail : undefined;
            throw new Error(detail ?? `Prediction service failed (${response.status})`);
        }

        const prediction = body as Prediction;

        const buffer = Buffer.from(await file.arrayBuffer());

        const uploadDir = path.join(process.cwd(), "public", "scans");

        await mkdir(uploadDir, {recursive: true});
        const uniqueName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;

        await writeFile(path.join(uploadDir, uniqueName), buffer);

        await db.insert(scan).values({
            score: Math.round(prediction.score),
            scanVerdict: prediction.verdict,
            label: uniqueName,
            image: `scans/${uniqueName}`,
            usedModel: formData.usedModel,
            ownerId: sessions.session.userId,
            ownerPatient: formData.ownerPatient,
        });

        updateTag("scans");

        return prediction;

    } catch (error) {

        console.error("Scan processing error:", error);

        return {
            error: error instanceof Error ? error.message : "Unable to process scan"
        };
    }
}

export async function getScans() {

    return getScansCached(await headers());
}

async function getScansCached(headers: ReadonlyHeaders) {
    "use cache"
    cacheTag("scans")

    const session = await auth.api.getSession({headers});

    if (session?.user.id != null) {
        return (await db.select().from(scan).where(eq(scan.ownerId, session.user.id))).reverse();
    }
}

export async function getScansById(id: number) {
    return getScansByIdCached(await headers(), id);
}

async function getScansByIdCached(headers: ReadonlyHeaders, id: number) {
    "use cache"

    cacheTag("scans")

    const session = await auth.api.getSession({headers});

    if (session?.user.id != null) {
        return (await db.select().from(scan).where(
            and(eq(scan.ownerId, session.user.id), eq(scan.ownerPatient, id)),
        )).reverse();
    }
}
