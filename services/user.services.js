import {db} from "../db/db.js"
import {UserTable} from "../models/user.model.js"
import { eq } from "drizzle-orm"

export async function  getUserByEmail(email){
    const existingUser = await db.select(
        {
            id:UserTable.id,
            firstName:UserTable.firstName,
            lastName:UserTable.lastName,
            email:UserTable.email,
            password:UserTable.password,
            salt:UserTable.salt
        })
                .from(UserTable)
                .where(eq(UserTable.email,email))

    return existingUser
}