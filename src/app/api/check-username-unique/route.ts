import { ApiResponse } from "@/lib/ApiResponse";
import { asyncHandler } from "@/lib/asyncHandler";
import { dbConnect } from "@/lib/db";
import { UserModel } from "@/model/user.model";
import { usernameSchema } from "@/schemas/signUp.schema";
import z from "zod";

export const GET = asyncHandler(async (request: Request) => {
    const { searchParams } = new URL(request.url)
    const { data: username, success, error } = usernameSchema.safeParse(searchParams.get('username'));
    if (!success) {
        const { fieldErrors } = z.flattenError(error)
        return Response.json(ApiResponse(400, 'ValidationError', undefined, fieldErrors), { status: 400 });
    }
    await dbConnect()
    const existingVerifiedUser = await UserModel.findOne({
        username, isVerified: true
    })
    if (!existingVerifiedUser) {
        return Response.json(ApiResponse(200, 'Username is unique.'), { status: 200 });
    }
    return Response.json({ success: false, message: 'Username is already taken' })
})