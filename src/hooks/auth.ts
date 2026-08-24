import { SignUp } from "@/schemas/signUp.schema";
import { Verify } from "@/schemas/verify.schema";
import { ApiResponse } from "@/types/ApiResponse";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios, { AxiosError, isAxiosError } from "axios";

export function useCheckUsernameIsUnqiue(username: string) {
    return useQuery({
        queryKey: ['auth', 'username', username],
        queryFn: async () => {
            const res = await axios.get<ApiResponse>(`/api/check-username-unique?username=${username}`)
            return res.data;
        },
        gcTime: 0,
        enabled: !!username
    })
}
export function useSignUp() {
    return useMutation({
        mutationFn: async (data: SignUp) => {
            const res = await axios.post<ApiResponse>(`/api/sign-up`, data)
            return res.data;
        }
    })
}

export function useVerify() {
    return useMutation({
        mutationFn: async (data: Verify) => {
            const res = await axios.post<ApiResponse>('/api/verify-code', data)
            return res.data;
        }
    })
}