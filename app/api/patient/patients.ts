'use server'

import {patients} from "@/src/db/patient";
import {db} from "@/src/db";
import {auth} from "@/lib/auth";
import {headers} from "next/headers";
import {and, eq, sql} from "drizzle-orm";
import {cacheTag, updateTag} from "next/cache";
import { ReadonlyHeaders } from "next/dist/server/web/spec-extension/adapters/headers";

export default async function makeAPatient({patient}: {
    patient: {
        firstName: string,
        lastName: string,
        phone: string,
    }
}) {

    return auth.api.getSession(
        {
            headers: await headers()
        }
    ).then((session) => {

        let error: Error | undefined;

        const newPatient: typeof patients.$inferInsert = {
            firstName: patient.firstName,
            lastName: patient.lastName,
            phone: patient.phone.replaceAll(" ", ""),
            ownerId: session?.session.userId as string,
        };

        if (newPatient.phone != null && newPatient.phone != "") {
            db.select().from(patients).where(and(eq(patients.phone, `${newPatient.phone.replaceAll(" ", "")}`), eq(patients.ownerId, `${newPatient.ownerId}`))).then((result) => {
                if (result.length > 0) {
                    error = Error("You already have a patient with that phone number.");
                    throw error;
                } else {
                    db.insert(patients).values(newPatient).then(() => {
                        console.log("PATIENT SAVED");
                    }).catch((err) => {
                        console.error(err);
                        error = err;
                        throw err;
                    });
                }
            }).catch((err) => {
                error = err;
                throw err;
            });
        } else {

            db.insert(patients).values(newPatient).then(() => {
                console.log("PATIENT SAVED");
            }).catch((err) => {
                console.error(err);
                error = err;
                throw err;
            });
        }

        updateTag('patients')

        return error ?? null;
    })
}

async function getAllPatientsCached(headers: ReadonlyHeaders) {

    'use cache'
    cacheTag('patients');

    const sessions = await auth.api.getSession(
        {
            headers: headers,
        }
    );
    return await db.select().from(patients).where(eq(patients.ownerId, `${sessions?.session.userId}`));
}

export async function getAllPatients() {

    return getAllPatientsCached(await headers());
}

export async function getPatientById(id: string) {

    return await getPatientByIdCached(id, await headers());
}

async function getPatientByIdCached(id: string, headers: ReadonlyHeaders) {

    'use cache'
    cacheTag('patient', id);

    const sessions = await auth.api.getSession(
        {
            headers: headers,
        }
    );

    return await db.select().from(patients).where(and(eq(patients.ownerId, `${sessions?.session.userId}`), sql`${patients.id} = ${id}`));
}