"use client"
import { useVerify } from "@/hooks/auth"
import { VerifyOtp, verifyOtpSchema } from "@/schemas/verify.schema"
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
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

const page = () => {
    const { username } = useParams<{ username: string }>()
    const { mutate, isPending } = useVerify()

    const form = useForm({
        resolver: zodResolver(verifyOtpSchema),
        defaultValues: {
            code: ""
        }

    })
    const onSubmit = (data: VerifyOtp) => {
        const payload = { ...data, username }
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
            }
        })
    }
    return (
        <div className="min-h-screen flex items-center justify-center">
            <Card className="w-full sm:max-w-sm ">
                <CardHeader>
                    <CardTitle>Verify your account</CardTitle>
                    <CardDescription>
                        Enter 6 digit verification code sent to you email
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id='verify' className="w-full max-w-xs" onSubmit={form.handleSubmit(onSubmit)} >
                        <FieldGroup>

                            <Controller
                                name='code'
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="text">OTP</FieldLabel>

                                        <InputOTP id='code' aria-invalid={fieldState.invalid} {...field} maxLength={6} defaultValue="">
                                            <InputOTPGroup>
                                                <InputOTPSlot index={0} />
                                                <InputOTPSlot index={1} />
                                                <InputOTPSlot index={2} />
                                                <InputOTPSlot index={3} />
                                                <InputOTPSlot index={4} />
                                                <InputOTPSlot index={5} />
                                            </InputOTPGroup>
                                        </InputOTP>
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
                                <Button type="submit" form="verify">
                                    Submit
                                </Button>)}

                    </Field>
                </CardFooter>
            </Card>
        </div>
    )
}

export default page