import { Request, Response, NextFunction } from 'express'

// 错误处理中间件
const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', err.message)
  console.error('Stack:', err.stack)

  const statusCode = res.statusCode !== 200 ? res.statusCode : 500

  res.status(statusCode).json({
    success: false,
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  })
}

export default errorMiddleware