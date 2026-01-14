import { Algorithm } from 'jsonwebtoken'

export const jwtConstants = {
    secret: process.env.SECRET_KEY,
    expiresIn: (process.env.ACCESS_TOKEN_EXPIRE || '30m') as any,
    algorithm: (process.env.ALGORITHM || 'HS256') as Algorithm,
}