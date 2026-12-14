"use client"

import {useDropzone} from "react-dropzone";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Button} from "@/components/ui/button";

export default function Home() {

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
      <>
        <main className="flex flex-col h-dvh flex-1 items-center justify-between p-6">
            <div className="flex flex-col w-full gap-14">
                <p className="text-4xl font-bold">Home</p>
                <div className="flex flex-col w-full gap-6">
                <div className="flex flex-row gap-10 w-full items-center justify-center">
                    <div {...getRootProps({className: "dropzone flex h-64 w-9/12 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border px-6 py-12 text-center"})}>
                        <input {...getInputProps()} />
                        <p className="text-2xl font-bold">Drop a scan</p>
                        <p className="text-sm text-muted-foreground">Or choose one from your device</p>
                    </div>
                </div>
                <div className="flex flex-row gap-7 justify-center">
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
                    </div>
                    <div className="flex flex-row gap-2 items-center">
                        <p className="text-lg">Patient</p>
                        <Select items={labels}>
                            <SelectTrigger className="w-[290px]">
                                <SelectValue placeholder="Select a Patient" />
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
                    </div>
                </div>
                <div className="flex gap-10 w-full items-center justify-center">
                    <Button className="font-bold pt-5 pb-5 pl-8 pr-8">Scan</Button>
                </div>
                </div>
            </div>
            <aside>
                <ul>{files}</ul>
            </aside>
            <div className="flex flex-col w-full">
                <hr/>
                <p className="text-xl font-bold mb-5 mt-1">Recents</p>
                <div className="flex w-full gap-7">
                    <div className="w-50 h-50 border rounded-4xl"/>
                    <div className="w-50 h-50 border rounded-4xl"/>
                    <div className="w-50 h-50 border rounded-4xl"/>
                    <div className="w-50 h-50 border rounded-4xl"/>
                </div>
            </div>
        </main>
      </>
  );
}
