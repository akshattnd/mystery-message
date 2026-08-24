import z from "zod";
export const usernameSchema = z.string()
    .min(2, "Username must be at least 2 characters ")
    .max(20, "Username must be at max 20 characters")
    .regex(/^[a-zA-Z0-9]+$/, 'Username should not contain any special characters')
export const signUpSchema = z.object({
    username: usernameSchema,
    email: z.email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "password must be at least 6  characters" })
})
export type SignUp = z.infer<typeof signUpSchema>