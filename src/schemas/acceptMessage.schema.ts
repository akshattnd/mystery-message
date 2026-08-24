import z from "zod";

export const acceptMessageSchema = z.object({
    acceptMessages: z.boolean()
})

export type AcceptMessages = z.infer<typeof acceptMessageSchema>