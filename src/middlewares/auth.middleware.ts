// import { Request, Response, NextFunction } from "express";
// import jwt from "jsonwebtoken";

// export const protect = (
//     req: Request,
//     res: Response,
//     next: NextFunction
// ) => {
//     const token = req.headers.authorization?.split(" ")[1];

//     if (!token) {
//         return res.status(401).json({
//             message: "Not authorized"
//         })
//     }


//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET!);

//         req.user = decoded as any;

//         next();
//     } catch (error) {
//         return res.status(401).json({
//             message: "Invalid token"
//         })
//     }
// }

import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// 1. تعريف الواجهة المخصصة هنا أيضاً لتوسيع الـ Request
interface AuthenticatedRequest extends Request {
  user?: {
    id: string | number;
    email?: string;
  };
}

export const authMiddleware = async (
  req: AuthenticatedRequest, // 2. تغيير النوع من Request إلى AuthenticatedRequest
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized, token missing" });
    }

    const token = authHeader.split(" ")[1];
    
    // فك تشفير التوكن (استبدل 'JWT_SECRET' بالمتغير الخاص بك أو process.env.JWT_SECRET)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as any;

    // 💥 هنا كان الخطأ 21، والآن سيعمل بشكل سليم تماماً
    req.user = {
      id: decoded.id,
      email: decoded.email,
    };

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized, invalid token" });
  }
};