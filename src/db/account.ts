import { pgTable } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";
import {user} from "@/src/db/user";

export const account = pgTable("account", {
    id: t.text("id").primaryKey(),
    userId: t.text("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
    accountId: t.text("accountId").notNull(),
    providerId: t.text("providerId").notNull(),
    accessToken: t.text("accessToken"),
    refreshToken: t.text("refreshToken"),
    accessTokenExpiresAt: t.timestamp("accessTokenExpiresAt", { precision: 6, withTimezone: true }),
    refreshTokenExpiresAt: t.timestamp("refreshTokenExpiresAt", { precision: 6, withTimezone: true }),
    scope: t.text("scope"),
    idToken: t.text("idToken"),
    password: t.text("password"),
    createdAt: t.timestamp("createdAt", { precision: 6, withTimezone: true }).notNull(),
    updatedAt: t.timestamp("updatedAt", { precision: 6, withTimezone: true }).notNull(),
}, (table) => [
    t.index("accountUserIdIdx").on(table.userId),
]);