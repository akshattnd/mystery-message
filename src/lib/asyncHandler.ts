import { NextResponse } from "next/server";
type Handler = (...args: any[]) => Promise<Response | void>
export const asyncHandler = (fn: Handler) => (async function (...args: any[]) {
    try {
        return await fn(...args)
    } catch (error) {
        console.error('Error: ', error);
        return NextResponse.json({
            success: false,
            message: error instanceof Error ? error.message : 'Internal Server Error'
        }, {
            status: 500
        })

    }
})