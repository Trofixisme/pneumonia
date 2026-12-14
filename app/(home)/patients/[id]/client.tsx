'use client'

import {useDropzone} from "react-dropzone";
import {Suspense} from "react";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Button} from "@/components/ui/button";

export default function PatientPage({patient}: {patient: {
        id: number
        ownerId: string
        firstName: string
        lastName: string
        phone: string | null
        createdAt: Date | null
        updatedAt: Date | null
    }
}) {

    const {acceptedFiles, getRootProps, getInputProps} = useDropzone();

    const files = acceptedFiles.map(file => (
        <>
            <img src={URL.createObjectURL(file)} width="100" height="100" />
        </>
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

    return (
        <main className="flex flex-col h-dvh w-dvh flex-1 items-start p-6 gap-6">
            <Suspense fallback={null}>
                <div className="flex flex-col w-full">
                    <p className="text-4xl font-bold">Patient</p>
                    <p className="text-xl text-muted-foreground capitalize">{patient.firstName + " " + patient.lastName}</p>
                </div>
                <div>
                    <hr/>
                </div>
            </Suspense>
            <div className="flex flex-col gap-10 w-full">
                <div {...getRootProps({className: "dropzone flex h-80 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border px-6 py-12 text-center"})}>
                    <input {...getInputProps()} />
                    <p className="text-2xl font-bold">Drop a scan</p>
                    <p className="text-sm text-muted-foreground">Or choose one from your device</p>
                </div>
                <div className="flex flex-row gap-2 items-center">
                    <p className="text-lg">Model</p>
                    <Select items={labels}>
                        <SelectTrigger className="w-[290px]">
                            <SelectValue placeholder="Select a Model" />
                        </SelectTrigger>
                        <SelectContent>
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
                        <Button className="font-bold pt-5 pb-5 pl-8 pr-8">Scan</Button>
                    </div>
                </div>
                <div className="flex flex-col w-full gap-3">
                    <hr/>
                    <p className="text-3xl font-bold mb-3">Scan History</p>
                    <div className="h-full flex flex-row overflow-scroll overflow-x-scroll snap-start snap-proximity scroll-fade scrollbar-none gap-7 pb-10">
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                        <div className="min-w-50 h-50 border rounded-4xl"/>
                    </div>
                </div>
            </div>
        </main>
    );
}