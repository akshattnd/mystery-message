import { asyncHandler } from "@/lib/asyncHandler";
import { dbConnect } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import { ApiResponse } from "@/lib/ApiResponse";
import { UserModel } from "@/model/user.model";

export const DELETE = asyncHandler(async (req: Request, { params }: { params: Promise<{ messageId: string }> }) => {
    const { messageId } = await params
    await dbConnect()
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
        return Response.json(ApiResponse(401, 'Unauthorized'), { status: 401 })
    }
    console.log(messageId)
    const res = await UserModel.updateOne({
        _id: session.user._id
    }, {
        $pull: { messages: { _id: messageId } }
    })
    if (res.matchedCount === 0) {
        return Response.json(ApiResponse(404, 'Message not found or already deleted '), { status: 404 })

    }
    return Response.json(ApiResponse(200, 'Message deleted'), { status: 200 })
})