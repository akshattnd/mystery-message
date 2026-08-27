import { ApiResponse } from "@/lib/ApiResponse";
import { asyncHandler } from "@/lib/asyncHandler";
import { dbConnect } from "@/lib/db";
import { UserModel } from "@/model/user.model";
import { sendMessageSechma } from "@/schemas/message.schema";

export const POST = asyncHandler(async (req: Request) => {
    await dbConnect();
    const { data, success, error } = sendMessageSechma.safeParse(await req.json())
    if (!success) {
        Response.json(ApiResponse(400, 'Validation Error', undefined, error.flatten().fieldErrors), { status: 400 })
    }
    const user = await UserModel.findOne({ username: data?.username }).exec()
    if (!user) {
        return Response.json(ApiResponse(404, 'User not found'), { status: 404 })
    }
    if (!user.isAcceptingMessages) {
        return Response.json(ApiResponse(403, 'User is not accepting messages'), { status: 403 })
    }
    const newMesage = { content: data?.content, createdAt: new Date() }
    user.messages.push(newMesage)
    await user.save()
    return Response.json(ApiResponse(200,"Message sent"))

})