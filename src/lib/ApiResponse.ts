export function ApiResponse<T>(statusCode: number,  data: T, message: string = 'Success') {
    return { success: statusCode < 400, message, data }
}