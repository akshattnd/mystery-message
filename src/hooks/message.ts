import { AcceptMessages } from "@/schemas/acceptMessage.schema";
import { ApiResponse } from "@/types/ApiResponse";
import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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
    return useQuery({
        queryKey: ['message', 'message-flip'],
        queryFn: async () => {
            const response = await axios.get<ApiResponse>('/api/accept-messages');
            return response.data
        }

    })
}
export function useAcceptMessage() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['messages', 'message-flip'],
        mutationFn: async (data: AcceptMessages) => {
            const res = await axios.post<ApiResponse>('/api/accept-messages', data)
            return res.data;
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: ['messages', 'message-flip']
            })

        }
    })
}
export function useMessageDelete() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['messages'],
        mutationFn: async (messageId: string) => {
            const res = await axios.delete<ApiResponse>(`/api/delete-message/${messageId}`);
            return res.data;
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: ["messages"]
            })

        }
    })
}