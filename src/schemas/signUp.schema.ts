import z from "zod";

export const signUpSchema = z.object({
    username: z.string().min(2, "Username must be at least 2 characters ").max(20, "Username must be at max 20 characters"),
    email: z.email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "password must be at least 6  characters" })
})