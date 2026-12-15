import {getPatientById} from "@/app/api/patient/patients";
import PatientPage from "@/app/(home)/patients/[id]/client";
import {getScansById} from "@/app/api/scan";

//opts this page out of boundary blocking cause by the sidebar caching
export const instant = false

export default async function Page({params}: {params: Promise<{ id: string }>}) {

    const id = await params
    const [result] = await getPatientById(id.id);
    const scans = await getScansById(Number.parseInt(id.id));

    return (<PatientPage patient={result} scans={scans} />);
}