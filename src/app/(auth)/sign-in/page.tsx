"use client"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from '@/components/ui/toast'
import { signIn } from "next-auth/react"
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { type SignUp, signUpSchema } from '@/schemas/signUp.schema'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Loader2 } from "lucide-react"

import { SignIn, signInSchema } from "@/schemas/signIn.schema"
import { useState } from "react"
import Link from "next/link"

const SignUp = () => {
    const router = useRouter()
    const [isPending, setIsPending] = useState<boolean>(false)
    const form = useForm<SignIn>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            identifier: "",
            password: ""
        }
    })

    const onSubmit = async (formData: SignIn) => {
        setIsPending(true)
        const res = await signIn('credentials', {
            ...formData,
            redirect: false
        })
        if (res?.error) {
            toast.add({
                type: 'error',
                description: res.error
            })
        } else {
            toast.add({
                type: 'success',
                description: "Login successfull"
            })
        }
        setIsPending(false)
        if (res?.url) {
            router.replace("/dashboard")
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center">
            <Card className="w-full sm:max-w-md">
                <CardHeader>
                    <CardTitle>  Welcome Back to True Feedback</CardTitle>
                    <CardDescription>
                        Sign In to start your anonymous adventure
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id='signIn' className="w-full max-w-xs" onSubmit={form.handleSubmit(onSubmit)} >
                        <FieldGroup>
                            <Controller
                                name='identifier'
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="identifier">Username / email</FieldLabel>
                                        <Input {...field} id="identifier" aria-invalid={fieldState.invalid} type="text" placeholder="Max Leiter" autoComplete='off' />
                                        {/* <FieldDescription>
                                Choose a unique username for your account.
                            </FieldDescription> */}
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name='password'
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="password">Password</FieldLabel>
                                        <Input {...field} id="password" aria-invalid={fieldState.invalid} type="password" placeholder="........." autoComplete='off' />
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
                            : (<><Button type="button" variant="outline" onClick={() => form.reset()}>
                                Reset
                            </Button>
                                <Button type="submit" form="signIn">
                                    Submit
                                </Button></>)}

                    </Field>
                    <div className="text-center mt-4">
                        <p>
                            Not a member yet?{' '}
                            <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
}

export default SignUp