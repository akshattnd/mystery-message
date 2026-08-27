"use client"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from '@/components/ui/toast'
import { useDebounce } from 'use-debounce';
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from "@/components/ui/field"
import Link from "next/link"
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
import { useCheckUsernameIsUnqiue, useSignUp } from "@/hooks/auth"
import { Loader2 } from "lucide-react"
import { isAxiosError } from "axios"

const SignUp = () => {
    const router = useRouter()
    const { mutate, isPending } = useSignUp()
    const form = useForm<SignUp>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            username: "",
            email: "",
            password: ""
        }
    })
    const username = form.watch('username');
    const [debounceUsername] = useDebounce(username, 500)
    const { data: usernameCheck } = useCheckUsernameIsUnqiue(debounceUsername)

    const onSubmit = (formData: SignUp) => {

        mutate(formData, {
            onSuccess: (data) => {
                toast.add({
                    type: 'success',
                    description: data.message || "Success",
                })
                router.push(`/verify/${formData.username}`)

            },
            onError(error) {
                if (isAxiosError(error)) {
                    toast.add({
                        type: 'error',
                        description: error.response?.data.message || "Error while submitting form",
                        priority: 'high'
                    })
                }
            }
        })
    }
    return (
        <div className="min-h-screen flex items-center justify-center">
            <Card className="w-full sm:max-w-md">
                <CardHeader>
                    <CardTitle>Join True Feedback</CardTitle>
                    <CardDescription>
                        Sign up to start your anonymous adventure
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id='signup' className="w-full max-w-xs" onSubmit={form.handleSubmit(onSubmit)} >
                        <FieldGroup>
                            <Controller
                                name='username'
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="username">Username</FieldLabel>
                                        <Input {...field} id="username" aria-invalid={fieldState.invalid} type="text" placeholder="Max Leiter" autoComplete='off' />
                                        {/* <FieldDescription>
                                Choose a unique username for your account.
                            </FieldDescription> */}
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        {usernameCheck && <p className={usernameCheck.success ? "text-green-500" : "text-red-500"}>{usernameCheck.message}</p>}
                                    </Field>
                                )}
                            />
                            <Controller
                                name='email'
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="email">Email</FieldLabel>
                                        <Input {...field} id="email" aria-invalid={fieldState.invalid} type="email" placeholder="max@gmail.com" autoComplete='off' />
                                        {/* <FieldDescription>
                                Choose a unique email for your account.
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
                                <Button type="submit" form="signup">
                                    Submit
                                </Button></>)}

                    </Field>
                    <div >
                        <p>
                            already a member {' '}
                            <Link href="/sign-in" className="text-blue-600 hover:text-blue-800">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
}

export default SignUp