import { pgTable } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";
import {user} from "@/src/db/user";

export const session = pgTable("session", {
    id: t.text("id").primaryKey(),
    userId: t.text("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
    token: t.varchar("token", { length: 255 }).notNull().unique(),
    expiresAt: t.timestamp("expiresAt", { precision: 6, withTimezone: true }).notNull(),
    ipAddress: t.text("ipAddress"),
    userAgent: t.text("userAgent"),
    createdAt: t.timestamp("createdAt", { precision: 6, withTimezone: true }).notNull(),
    updatedAt: t.timestamp("updatedAt", { precision: 6, withTimezone: true }).notNull(),
}, (table) => [
    t.index("sessionUserIdIdx").on(table.userId),
]);