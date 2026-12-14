import { pgTable } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";

export const verification = pgTable("verification", {
    id: t.text("id").primaryKey(),
    identifier: t.text("identifier").notNull(),
    value: t.text("value").notNull(),
    expiresAt: t.timestamp("expiresAt", { precision: 6, withTimezone: true }).notNull(),
    createdAt: t.timestamp("createdAt", { precision: 6, withTimezone: true }).notNull(),
    updatedAt: t.timestamp("updatedAt", { precision: 6, withTimezone: true }).notNull(),
}, (table) => [
    t.index("verificationIdentifierIdx").on(table.identifier),
]);