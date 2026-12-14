"use client"

import {useDropzone} from "react-dropzone";

export default function Home() {

    const {acceptedFiles, getRootProps, getInputProps} = useDropzone();

    const files = acceptedFiles.map(file => (
        <>
            <img src={URL.createObjectURL(file)} width="100" height="100" />
        </>
    ));

  return (
      <>
        <main className="flex flex-col h-dvh   200729
         flex-1 items-center justify-center p-6">
            <div className="flex flex-col w-full">
                <p className="text-4xl font-bold">Home</p>
            </div>
          <div className="flex h-full w-full items-center justify-center">
              <div {...getRootProps({className: "dropzone flex h-64 w-80 w-full max-w-xl flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border px-6 py-12 text-center"})}>
                  <input {...getInputProps()} />
                  <p className="text-sm font-medium">Drag n drop or choose file</p>
                  <p className="text-sm text-muted-foreground">Choose a file from your device</p>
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
