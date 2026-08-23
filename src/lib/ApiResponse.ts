export function ApiResponse<T>(statusCode: number, message: string = 'Success', data?: T, errors?: any) {
    return { success: statusCode < 400, message, data, errors: errors }
}