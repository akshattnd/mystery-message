import { AcceptMessages } from "@/schemas/acceptMessage.schema";
import { ApiResponse } from "@/types/ApiResponse";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
export function useMessages() {
    return useQuery({
        queryKey: ['messages'],
        queryFn: async () => {
            const res = await axios.get<ApiResponse>('/api/get-messages');
            return res.data
        }
    })
}
export function useMessageFlip() {
    return useMutation({
        mutationKey: ['message'],
        mutationFn: async () => {
            const response = await axios.get<ApiResponse>('/api/accept-messages');
            return response.data
        }

    })
}
export function useAcceptMessage() {
    return useMutation({
        mutationKey: ['message'],
        mutationFn: async (data: AcceptMessages) => {
            const res = await axios.post<ApiResponse>('/api/accept-messages', data)
            return res.data;
        }
    })
}
export function useMessageDelete() {
    return useMutation({
        mutationKey:['message'],
        mutationFn: async (messageId: string) => {
            const res = await axios.delete<ApiResponse>(`/api/delete-message/${messageId}`);
            return res.data;
        }
    })
}