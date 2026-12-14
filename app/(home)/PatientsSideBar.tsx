import {AppSidebar} from "@/components/app-sidebar";
import {getAllPatients} from "@/app/_patient/patients";

export default async function PatientsSideBar() {

    const patients = await getAllPatients();

    return (
        <AppSidebar patients={patients} />
    )
}