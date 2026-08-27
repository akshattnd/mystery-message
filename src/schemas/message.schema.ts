import z from "zod";
import { usernameSchema } from "./signUp.schema";

export const messageSchema = z.object({
    content: z.string()
        .min(10, { message: 'Content must be at least of 10 characters' })
        .max(300, { message: 'Content must be at max of 300 characters' })
})
export const sendMessageSechma = messageSchema.extend({
    username: usernameSchema
})
export type SendMessage = z.infer<typeof sendMessageSechma>
export type Message = z.infer<typeof messageSchema>