import { ApiResponse } from "@/lib/ApiResponse"
import { asyncHandler } from "@/lib/asyncHandler"
import { signUpSchema } from "@/schemas/signUp.schema"
import { dbConnect } from "@/lib/db"
import { UserModel } from "@/model/user.model"
import bcrypt from "bcryptjs"
import { sendVerificationEmail } from "@/helper/sendVerificationEmail"
export const POST = asyncHandler(async (request: Request) => {

    const { data, success, error } = signUpSchema.safeParse(await request.json())
    if (!success) return Response.json(ApiResponse(400, null, error.message), { status: 400 });
    await dbConnect()
    const { username, email, password } = data;
    const existingVerifiedUserByUsername = await UserModel.findOne({
        username,
        isVerified: true,
    })
    if (existingVerifiedUserByUsername) {
        return Response.json(ApiResponse(400, null, "Username is already taken"), { status: 400 });
    }
    const existingUserByEmail = await UserModel.findOne({ email })
    let verifyCode = (Math.floor(100000 + Math.random() * 900000)).toString();
    let createdUser = null;
    if (existingUserByEmail) {
        if (existingUserByEmail.isVerified) {
            return Response.json(ApiResponse(400, null, 'User already exist with this Email'), { status: 400 });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        existingUserByEmail.password = hashedPassword;
        existingUserByEmail.verifyCode = verifyCode
        existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 360000);
        await existingUserByEmail.save()
        createdUser = existingUserByEmail;
    } else {
        const hashedPassword = await bcrypt.hash(password, 10);
        const expiryDate = new Date()
        expiryDate.setHours(expiryDate.getHours() + 1);
        createdUser = await UserModel.create({
            username,
            email,
            password: hashedPassword,
            verifyCode,
            verifyCodeExpiry: expiryDate,
            isVerified: false,
            isAcceptingMessage: true,
            messages: []
        })
    }
    const emailRes = await sendVerificationEmail(email, username, verifyCode);
    if (!emailRes.success) {
        throw new Error(emailRes.message)
    }
    return Response
        .json(ApiResponse(201, createdUser, "User Registered Successfull. Plz verify your email"), { status: 201 })

})