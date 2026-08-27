"use client"
import MessageCard from "@/components/MessageCard";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useMessageDelete, useMessages } from "@/hooks/message";
import { Message } from "@/model/user.model";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const page = () => {
    const { data: session } = useSession()
    const user = session?.user
    const { data, refetch } = useMessages()
    const messages = data?.data.messages || [] as Message[]
    const { mutateAsync } = useMessageDelete()


    const baseUrl =
    typeof window !== "undefined"
        ? `${window.location.protocol}//${window.location.host}`
        : "";
    const profileUrl = `${baseUrl}/u/${user?.username}`;
    const handelDeleteMessage = async (messageId: string) => {
        const data = await mutateAsync(messageId)
        toast.add({
            type: data.success ? 'success' : 'error',
            description: data.message
        })
    }
    const copyToClipboard = () => {
        navigator.clipboard.writeText(profileUrl);
        toast.add({
            type: 'success',
            description: 'URL Copied',
        });
    };

    return (
        <div className="my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded w-full max-w-6xl">
            <h1 className="text-4xl font-bold mb-4">User Dashboard</h1>
            <div className="mb-4">
                <h2 className="text-lg font-semibold mb-2">Copy Your Unique Link</h2>{' '}
                <div className="flex items-center">
                    <input
                        type="text"
                        value={profileUrl}
                        disabled
                        className="input input-bordered w-full p-2 mr-2"
                    />
                    <Button onClick={copyToClipboard}>Copy</Button>
                </div>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {messages.length > 0 ? (
                    messages.map((message: any) => (
                        <MessageCard
                            key={message._id}
                            message={message}
                            onMessageDelete={handelDeleteMessage}
                        />
                    ))
                ) : (
                    <p>No messages to display.</p>
                )}
            </div>
        </div>
    )
}

export default page