import { ApiResponse } from "@/lib/ApiResponse";
import { asyncHandler } from "@/lib/asyncHandler";
import { dbConnect } from "@/lib/db";
import { UserModel } from "@/model/user.model";
import { verifySchema } from "@/schemas/verify.schema";

export const POST = asyncHandler(async (request: Request) => {
    const { data, success, error } = verifySchema.safeParse(await request.json());
    if (!success) {

        return Response.json(
            ApiResponse(400, 'Validation Error', undefined, error.flatten().fieldErrors)
            , {
                status: 400
            })
    }
    const { username, code } = data;
    await dbConnect()
    const existingUser = await UserModel.findOne({ username });
    if (!existingUser) {
        return Response.json(ApiResponse(400, 'User not found'), { status: 400 })
    }
    if (existingUser.verifyCode !== code) {
        return Response.json(ApiResponse(400, 'Invalid Verification code'), { status: 400 })
    }
    const isCodeNotExpired = new Date(existingUser.verifyCodeExpiry) > new Date();
    if (!isCodeNotExpired) {
        return Response.json(ApiResponse(400, 'Verification code expired'));
    }
    existingUser.isVerified = true;
    await existingUser.save()
    return Response.json(ApiResponse(200, 'User verified Successfully'))
})