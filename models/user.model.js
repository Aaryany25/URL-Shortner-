import { timestamp, uuid, varchar ,text} from "drizzle-orm/pg-core"
import {pgTable} from "drizzle-orm/pg-core"
// import { password } from "pg/lib/defaults"

export const  UserTable = pgTable("users",{
    id:uuid().primaryKey().defaultRandom(),

    firstName :varchar("first_name",{length:55}).notNull(),
    lastName :varchar("Last_name",{length:55}),

    email:varchar({length:255}).notNull().unique(),

    password:text().notNull(),
    salt:text().notNull(),

    createdAT:timestamp("created_AT").defaultNow().notNull(),
    UpdatedAT:timestamp("Updated_AT").$onUpdate(()=>new Date()),


})