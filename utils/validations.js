import {z} from "zod"
export const SignUpPostRequest =z.object({
 firstName: z.string(),
 lastName:z.string().optional(),
 email:z.string().email(),
 password:z.string().min(3)
})

export const LoginPostRequest = z.object({
    email:z.string().email(),
    password:z.string().min(3)
})