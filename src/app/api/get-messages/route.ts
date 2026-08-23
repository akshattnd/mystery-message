import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { dbConnect } from "@/lib/db";
import { UserModel } from "@/model/user.model";
import { User } from "next-auth";
import { asyncHandler } from "@/lib/asyncHandler";
import { ApiResponse } from "@/lib/ApiResponse";
import mongoose from "mongoose";
export const GET = asyncHandler(async (request: Request) => {
    await dbConnect()
    const session = await getServerSession(authOptions)
    const user: User = session?.user as User

    if (!session || !user) {
        return Response.json(ApiResponse(401, 'Not authenticated'), { status: 401 });

    }
    const userId = new mongoose.Types.ObjectId(user._id);
    const currentUser = await UserModel.aggregate([
        { $match: { _id: userId } },
        { $unwind: "$messages" },
        { $sort: { 'messages.createdAt': -1 } },
        { $group: { _id: '$_id', messages: { $push: '$messages' } } }
    ]).exec()
    if (!currentUser || currentUser?.length === 0) {
        return Response.json(ApiResponse(404, 'User not found'), { status: 404 });
    }
    return Response.json(ApiResponse(200, 'Success', { messages: currentUser[0].messages }));
});