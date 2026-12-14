import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import {UserPatientRelation} from "@/src/db/relations/user-patient-relation";

export const db = drizzle({
    connection: {
        connectionString: process.env.DATABASE_URL!,
        ssl: true
    },
    //does nothing
    relations: UserPatientRelation
});