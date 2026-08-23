import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { dbConnect } from "@/lib/db";
import { UserModel } from "@/model/user.model";
import { User } from "next-auth";
import { asyncHandler } from "@/lib/asyncHandler";
import { ApiResponse } from "@/lib/ApiResponse";
import { acceptMessageSchema } from "@/schemas/acceptMessage.schema";
export const POST = asyncHandler(async (request: Request) => {
    await dbConnect()
    const session = await getServerSession(authOptions)
    const user: User = session?.user as User

    if (!session || !user) {
        return Response.json(ApiResponse(401, 'Not authenticated'), { status: 401 });

    }
    const { data, success, error } = acceptMessageSchema.safeParse(await request.json())
    if (!success) {
        return Response.json(ApiResponse(400, 'Validation error', undefined, error.flatten().fieldErrors));
    }
    const { acceptMessages } = data;
    const updatedUser = await UserModel.findByIdAndUpdate(user._id,
        { isAcceptingMessage: acceptMessages }
        , { new: true })
    if (!updatedUser) {
        return Response.json(ApiResponse(404, 'User not found'), { status: 404 });
    }
    return Response.json(ApiResponse(200, 'Message Accepting status updated'), { status: 200 });
})

export const GET = asyncHandler(async (request: Request) => {
    await dbConnect()
    const session = await getServerSession(authOptions)
    const user: User = session?.user as User

    if (!session || !user) {
        return Response.json(ApiResponse(401, 'Not authenticated'), { status: 401 });
    }
    const foundUser = await UserModel.findById(user._id);
    if (!foundUser) {
        return Response.json(ApiResponse(404, 'Not Found'), { status: 404 });
    }
    return Response.json(ApiResponse(200, 'Success',
        { isAcceptingMessages: foundUser.isAcceptingMessages }));

})