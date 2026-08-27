"use client"
import { toast } from "@/components/ui/toast"
import { useParams } from "next/navigation"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from "@/components/ui/field"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { useSendMessage } from "@/hooks/message"
import { Message, messageSchema, sendMessageSechma } from "@/schemas/message.schema"
import { Textarea } from "@/components/ui/textarea"

const page = () => {
    const { username } = useParams<{ username: string }>()
    const { mutate, isPending } = useSendMessage()

    const form = useForm({
        resolver: zodResolver(messageSchema),
        defaultValues: {
            content: ""
        }

    })
    const onSubmit = (data: Message) => {
        const payload = { content: data.content.trim(), username }
        mutate(payload, {
            onSuccess(data) {
                toast.add({
                    type: "success",
                    description: data.message
                })

            },
            onError(error) {
                toast.add({
                    type: "error",
                    description: error.message
                })
            },
            onSettled() {
                form.reset()
            }
        })
    }
    return (
        <div className="min-h-screen flex items-center justify-center">
            <Card className="w-full sm:max-w-sm ">
                <CardHeader>
                    <CardTitle>Public Profile Link</CardTitle>
                    <CardDescription>
                        Send Anonymous Message to @{username}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id='message' className="w-full max-w-xs" onSubmit={form.handleSubmit(onSubmit)} >
                        <FieldGroup>
                            <Controller
                                name='content'
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="text"></FieldLabel>
                                        <Textarea
                                            placeholder="Write your anonymous message here"
                                            className="resize-none"
                                            {...field}
                                        />
                                        {/* <FieldDescription>
                                Must be at least 8 characters long..
                            </FieldDescription> */}
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />

                        </FieldGroup>

                    </form>

                </CardContent>
                <CardFooter>
                    <Field orientation="horizontal">
                        {isPending
                            ? <Loader2 className="animate-spin" />
                            : (
                                <Button type="submit" form="message">
                                    Send
                                </Button>)}

                    </Field>
                </CardFooter>
            </Card>
        </div>
    )
}
export default page