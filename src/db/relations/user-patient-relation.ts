
import {defineRelations} from "drizzle-orm";
import {patients} from "@/src/db/patient";
import {user} from "@/src/db/user";

//does nothing

export const UserPatientRelation = defineRelations({ user, patients }, (r) => ({

    patients: {
        ownerId: r.one.user({
            from: r.patients.id,
            to: r.user.id
        }),
    }
}))
