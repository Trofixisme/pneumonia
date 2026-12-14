import {AppSidebar} from "@/components/app-sidebar";
import {getAllPatients} from "@/app/api/patient/patients";

export default async function PatientsSideBar() {

    const patients = await getAllPatients();

    return (
        <AppSidebar patients={patients} />
    )
}