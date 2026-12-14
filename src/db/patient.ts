import {integer, pgTable, varchar} from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";

export const patients = pgTable("patients", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    ownerId: varchar().notNull(),
    firstName: varchar().notNull(),
    lastName: varchar().notNull(),
    phone: varchar(),
    createdAt: t.timestamp({ precision: 6, withTimezone: true }).defaultNow(),
    updatedAt: t.timestamp({ precision: 6, withTimezone: true }).defaultNow(),
})