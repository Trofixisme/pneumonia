import {getAllPatients} from "@/app/api/patient/patients";
import {Home} from "@/app/(home)/home";
import {getScans} from "@/app/api/scan";

export const instant = false

export default async function Page() {

    const patients = await getAllPatients();
    const scanHistory = await getScans();

    return (
        <Home patients={patients} scanHistory={scanHistory} />
    )
}