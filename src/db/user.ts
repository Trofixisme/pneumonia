import { pgTable } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";

export const user = pgTable("user", {
    id: t.text("id").primaryKey(),
    name: t.text("name").notNull(),
    email: t.varchar("email", { length: 255 }).notNull().unique(),
    emailVerified: t.boolean("emailVerified").notNull(),
    image: t.text("image"),
    createdAt: t.timestamp("createdAt", { precision: 6, withTimezone: true }).notNull(),
    updatedAt: t.timestamp("updatedAt", { precision: 6, withTimezone: true }).notNull(),
});