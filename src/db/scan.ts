import {integer, pgTable, varchar} from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";

export const scan = pgTable("scan", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    label: t.text(),
    scanVerdict: t.varchar({ length: 255 }).notNull(),
    score: integer().notNull(),
    usedModel: t.text(),
    ownerPatient: integer().notNull(),
    ownerId: varchar().notNull(),
    image: t.text("image"),
    createdAt: t.timestamp({ precision: 6, withTimezone: true }).defaultNow(),
    updatedAt: t.timestamp({ precision: 6, withTimezone: true }).defaultNow(),
});