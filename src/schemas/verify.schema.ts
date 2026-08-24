import { z } from "zod";
import { usernameSchema } from "./signUp.schema";
export const verifySchema = z.object({
    username: usernameSchema,
    code: z.string().length(6, "Verification code must be 6 digits")
})

export const verifyOtpSchema = z.object({
    code: z.string().length(6, "Verification code must be 6 digits")
})
export type Verify = z.infer<typeof verifySchema>
export type VerifyOtp = z.infer<typeof verifyOtpSchema>