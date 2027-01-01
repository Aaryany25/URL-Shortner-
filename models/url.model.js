import { timestamp, uuid, varchar ,text} from "drizzle-orm/pg-core"
import {pgTable} from "drizzle-orm/pg-core"
import { UserTable } from "./user.model.js"

export const urlTable =pgTable("urls",{
    id:uuid().primaryKey().defaultRandom(),
    shortCode : varchar("code",{length:155}).notNull().unique(),
    TargetUrl:text("target_url").notNull(),

    UserId:uuid("user_id").references(()=>UserTable.id).notNull(),
      createdAT:timestamp("created_AT").defaultNow().notNull(),
    UpdatedAT:timestamp("Updated_AT").$onUpdate(()=>new Date()),
})