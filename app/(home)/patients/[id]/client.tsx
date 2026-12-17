'use client'

import {useDropzone} from "react-dropzone";
import {FormEvent, Suspense} from "react";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {scan} from "@/src/db/scan";
import {Button} from "@/components/ui/button";
import Image from "next/image";
import {addScan} from "@/app/api/scan";
import {toast} from "@/components/ui/toast";
import {Field, FieldGroup} from "@/components/ui/field";

export default function PatientPage({patient, scans}: {patient: {
        id: number
        ownerId: string
        firstName: string
        lastName: string
        phone: string | null
        createdAt: Date | null
        updatedAt: Date | null
    }, scans?: typeof scan.$inferSelect[]} ) {

    const {acceptedFiles, getRootProps, getInputProps} = useDropzone();

    const pneumoniaCases = scans?.filter((scan) => scan.scanVerdict.toLowerCase() === "pneumonia").length ?? 0;
    const normalCases = scans?.filter((scan) => scan.scanVerdict.toLowerCase() === "normal").length ?? 0;

    const files = acceptedFiles.map(file => (
        <div className="flex border-3 h-40 w-40 rounded-3xl items-center" key={file.name}>
            <Image src={URL.createObjectURL(file)} className="w-full h-full object-cover rounded-[19px]" width={100}
                   height={0} alt={"Your Scan"}/>
        </div>
    ));

    const labels = [
        {
         label: "Convolutional Neural Network (CNN)",
        value: "CNN",
        },
        {
         label: "Transfer Learning",
        value: "transfer-learning",
        }
    ]

    async function submitScan(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const selectedFile = acceptedFiles[0];
        if (!selectedFile) {
            toast.add({description: "Please select an X-ray image first"});
            return;
        }

        selectedFile.handle?.getFile().then((file) => {
            if (!file) return;
            addScan({
                ownerPatient: patient.id,
                usedModel: formData.get("model")!.toString(),
            }, file).then(r => {
                toast.add({
                    description: "error" in r ? r.error : `${r.verdict} (${r.score}%)`
                })
            });
        })
    }

    return (
        <main className="flex flex-col h-dvh w-full flex-1 items-start p-6 gap-6">
            <div className="flex flex-col w-full gap-4">
                <Suspense fallback={null}>
                    <div className="flex flex-col w-full">
                        <p className="text-4xl font-bold">Patient</p>
                        <p className="text-xl text-muted-foreground capitalize">{patient.firstName + " " + patient.lastName}</p>
                    </div>
                    <div>
                        <hr/>
                    </div>
                </Suspense>
                <section aria-label="Case totals" className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1 rounded-xl border-2 border-red-200 p-5 justify-center">
                        <p className="text-sm text-muted-foreground self-center">Pneumonia</p>
                        <p className="text-3xl font-bold self-center text-red-400" aria-live="polite">{pneumoniaCases}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-xl border-2 p-5">
                        <p className="text-sm text-muted-foreground self-center">Normal cases</p>
                        <p className="text-3xl font-bold self-center" aria-live="polite">{normalCases}</p>
                    </div>
                </section>
            </div>
            <div className="flex flex-col gap-6 w-full">
                <form onSubmit={submitScan} className="contents">
                    <div {...getRootProps({className: "dropzone flex h-80 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border px-6 py-12 text-center"})}>
                        <input {...getInputProps()} />
                        <p className="text-2xl font-bold">Drop a scan</p>
                        <p className="text-sm text-muted-foreground">Or choose one from your device</p>
                    </div>
                    <FieldGroup>
                        <Field>
                            <div className="flex flex-row gap-2 items-center">
                                <p className="text-lg">Model</p>
                                        <Select required name='model' items={labels}>
                                            <SelectTrigger className="w-fit">
                                                <SelectValue placeholder="Select a Model" />
                                            </SelectTrigger>
                                            <SelectContent className="w-fit">
                                                <SelectGroup>
                                                    {labels.map((label) => (
                                                        <SelectItem key={label.value} value={label.value}>
                                                            {label.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                <div className="flex gap-10 w-full ml-3">
                                    <Button type="submit" className="font-bold pt-5 pb-5 pl-8 pr-8">Scan</Button>
                                </div>
                            </div>
                        </Field>
                    </FieldGroup>
                </form>
                <aside>
                    {files}
                </aside>
                <div className="flex flex-col w-full gap-3">
                    <hr/>
                    <p className="text-3xl font-bold mb-3">Scan History</p>
                    <div className="flex-wrap flex-row flex items-stretch gap-7 pb-3">
                        {scans?.map((scan) => {
                            return (
                                <div className="flex flex-col min-w-55 h-55 border rounded-4xl" key={scan.id}>
                                    {scan.image ?
                                        <Image src={`/${scan.image}`} width={100} height={0} className="w-full h-25 object-cover rounded-t-[24px]" alt="Screenshot" />
                                        : <></>
                                    }
                                    <div className="flex flex-col h-full w-full p-2 justify-between">
                                        <div className="flex flex-col w-full h-full gap-1.5">
                                            <div className="flex flex-row justify-between">
                                                <p className="font-bold text-sm">{scan.createdAt?.toDateString()}</p>
                                                <div className="flex bg-black text-white rounded-full w-fit items-center justify-center align-middle">
                                                    <p className="text-[11px] ml-2 mr-2 capitalize">{scan.usedModel == "transfer-learning" ? "TL" : scan.usedModel == "CNN" ? "CNN" : "Unknown"}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-row justify-between">
                                                <div className="flex items-center gap-1">
                                                    {scan.scanVerdict == 'pneumonia' ?
                                                        <div className="h-3 w-3 bg-red-500 rounded-full"/>
                                                        : <></>
                                                    }
                                                    <p className="flex flex-row text-sm capitalize font-bold">{scan.scanVerdict}</p>
                                                </div>
                                                <p className="text-sm">{scan.score}%</p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full gap-2">
                                            <hr/>
                                            <p className="pl-1 text-sm font-bold capitalize">
                                                {patient.firstName + ' ' + patient.lastName}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </main>
    );
}
