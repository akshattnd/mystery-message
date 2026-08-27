import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/lib/db";
import { UserModel } from "@/model/user.model";
export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            id: "credentials",
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'text' },
                password: { label: 'Password', type: 'password' }
            },
            async authorize(credentials: any): Promise<any> {
                await dbConnect()
                try {
                    // console.log(credentials)
                    const user = await UserModel.findOne({
                        $or: [
                            { email: credentials.identifier },
                            { username: credentials.identifier },
                        ]
                    })

                    if (!user) {
                        throw new Error('No user found with this email or username');
                    }
                    if (!user.isVerified) {
                        throw new Error('Please verify you account before logging in');
                    }
                    const isPasswordCorrent = await bcrypt.compare(credentials.password, user.password);
                    if (!isPasswordCorrent) {
                        throw new Error('Incorrect Password')
                    }
                    return user;
                } catch (error: any) {
                    throw new Error(error);
                }

            }

        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (!user) return token;
            token._id = user._id!.toString();
            token.username = user.username;
            token.isVerified = user.isVerified;
            token.isAcceptingMessages = user.isAcceptingMessages
            return token
        },
        async session({ session, token }) {
            if (!token) return session;
            session.user._id = token._id
            session.user.isVerified = token.isVerified;
            session.user.isAcceptingMessages = token.isAcceptingMessages
            session.user.username = token.username;
            return session;
        }
    },
    session: {
        strategy: 'jwt',
    },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: '/sign-in'
    }
}
