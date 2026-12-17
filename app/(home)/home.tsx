"use client"

import {useDropzone} from "react-dropzone";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Button} from "@/components/ui/button";
import {FormEvent, Suspense} from "react";
import {addScan} from "@/app/api/scan";
import {toast} from "@/components/ui/toast";
import {FieldGroup} from "@/components/ui/field";
import {Field} from "@/components/ui/field";
import {scan} from "@/src/db/scan";
import Image from "next/image";

export function Home({patients, scanHistory} : {patients: {
        id: number
        ownerId: string
        firstName: string
        lastName: string
        phone: string | null
        createdAt: Date | null
        updatedAt: Date | null
    }[], scanHistory?: typeof scan.$inferSelect[]}) {

    const {acceptedFiles, getRootProps, getInputProps} = useDropzone();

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

    const patientsSelect = patients.map(patient => ({
        label: patient.firstName + " " + patient.lastName,
        value: patient.id,
    }))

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
                ownerPatient: Number.parseInt(formData.get("patient")!.toString()),
                usedModel: formData.get("model")!.toString(),
            }, file).then(r => {
                toast.add({
                    description: "error" in r ? r.error : `${r.verdict} (${r.score}%)`
                })
            });
        })
    }

    return (
        <>
            <main className="flex flex-col h-dvh w-full justify-between p-6">
                <div className="flex flex-col w-full gap-14">
                    <p className="text-4xl font-bold">Home</p>
                    <form onSubmit={submitScan} method="POST">
                    <div className="flex flex-col w-full gap-6">
                        <FieldGroup>
                            <Field>
                                <div className="flex flex-row gap-10 w-full lg:items-center sm:justify-center">
                                    <div {...getRootProps({className: "dropzone flex h-64 lg:w-9/12 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border px-6 py-12 text-center"})}>
                                        <input {...getInputProps()} />
                                        <p className="text-2xl font-bold">Drop a scan</p>
                                        <p className="text-sm text-muted-foreground">Or choose one from your device</p>
                                    </div>
                                </div>
                            </Field>
                            <div className="flex flex-row gap-7 lg:justify-center">
                                <div className="flex flex-row gap-2 items-center">
                                    <p>Model</p>
                                    <Field>
                                        <Select required name='model' id='model' items={labels}>
                                            <SelectTrigger className="w-fit">
                                                <SelectValue className="w-fit" placeholder="Select a Model" />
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
                                    </Field>
                                </div>
                                <div className="flex flex-row gap-2 items-center">
                                    <p>Patient</p>
                                    <Suspense fallback={null}>
                                        <Field>
                                        <Select required name='patient' id='patient' items={patientsSelect}>
                                            <SelectTrigger className="w-fit capitalize">
                                                <SelectValue placeholder="Select a Patient" />
                                            </SelectTrigger>
                                            <SelectContent className="w-fit">
                                                <SelectGroup>
                                                    {patientsSelect.map((label) => (
                                                        <SelectItem className="capitalize" key={label.value} value={label.value}>
                                                            {label.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                        </Field>
                                    </Suspense>
                                </div>
                            </div>
                            <div className="flex gap-10 w-full items-center lg:justify-center">
                                <Button type="submit" className="font-bold pt-5 pb-5 pl-8 pr-8 w-full lg:w-fit">Scan</Button>
                            </div>
                        </FieldGroup>
                    </div>
                    </form>
                </div>
                <aside className="flex mt-2 lg:justify-center">
                    {files}
                </aside>
                <br/>
                <div className="flex flex-col">
                    <hr/>
                    <p className="text-xl font-bold mb-5 mt-1">Recents</p>
                    <div className="flex flex-row space-x-6 no-scrollbar overflow-x-auto pb-5">
                        {scanHistory?.map((scan) => {
                            return (
                                <div className="flex flex-col min-w-53 h-53 border rounded-4xl" key={scan.id}>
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
                                            <p className="pl-1 text-sm font-bold capitalize">{patients.find((element) => element.id == scan.ownerPatient)?.firstName + " " + patients.find((element) => element.id == scan.ownerPatient)?.lastName}</p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </main>
        </>
    );
}
