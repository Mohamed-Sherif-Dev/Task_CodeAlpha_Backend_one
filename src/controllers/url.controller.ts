// import { Request, Response, NextFunction } from "express";
// import * as urlService from "../services/url.service";
// import { prisma } from "../prisma/client";

// export const createUrl = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const url = await urlService.createShortUrl(
//       req.body.originalUrl,
//       req.body.customAlias,
//       req.user.id 
//     );

//     res.status(201).json(url);
//   } catch (error) {
//     next(error);
//   }
// };

// export const redirect = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const original = await urlService.redirectUrl(
//       req.params.shortCode as string
//     );

//     res.redirect(original);
//   } catch (error) {
//     next(error);
//   }
// };

// export const getMyUrls = async (
//   req: Request,
//   res: Response
// ) => {
//   const urls = await prisma.url.findMany({
//     where: {
//       userId: req.user.id,
//     },
//   });

//   res.json(urls);
// };

// export const deleteUrl = async (
//   req: Request,
//   res: Response
// ) => {
//   await prisma.url.delete({
//     where: {
//       id: req.params.id as string,
//     },
//   });

//   res.json({
//     message: "Deleted successfully",
//   });
// };

// export const analytics = async (
//   req: Request,
//   res: Response
// ) => {
//   const data = await prisma.url.findUnique({
//     where: {
//       shortCode: req.params.shortCode as string,
//     },
//   });

//   res.json(data);
// };


import { Request, Response, NextFunction } from "express";
import * as urlService from "../services/url.service";
import { prisma } from "../prisma/client";

// 1. تعريف واجهة (Interface) مخصصة لتوسيع الـ Request ليشمل الـ user
interface AuthenticatedRequest extends Request {
  user?: {
    id: string | number; // تعديل النوع حسب نوع الـ ID في الـ Schema بتاعك (إن كان String UUID أو Int)
    email?: string;
  };
}

export const createUrl = async (
  req: AuthenticatedRequest, // استخدام الواجهة الجديدة هنا
  res: Response,
  next: NextFunction
) => {
  try {
    // التأكد من وجود الـ user لتفادي أي Runtime error
    if (!req.user) {
       return res.status(401).json({ message: "Unauthorized" });
    }

    const url = await urlService.createShortUrl(
      req.body.originalUrl,
      req.body.customAlias,
      req.user.id as string
    );

    res.status(201).json(url);
  } catch (error) {
    next(error);
  }
};

export const redirect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const original = await urlService.redirectUrl(
      req.params.shortCode as string
    );

    res.redirect(original);
  } catch (error) {
    next(error);
  }
};

export const getMyUrls = async (
  req: AuthenticatedRequest, // استخدام الواجهة الجديدة هنا
  res: Response,
  next: NextFunction // إضافة الـ next للاحتياط ومعالجة الأخطاء
) => {
  try {
    if (!req.user) {
       return res.status(401).json({ message: "Unauthorized" });
    }

    const urls = await prisma.url.findMany({
      where: {
        userId: req.user.id as any, // الـ as any هنا لضمان عدم حدوث تعارض مع نوع الـ ID في قاعدة البيانات
      },
    });

    res.json(urls);
  } catch (error) {
    next(error);
  }
};

export const deleteUrl = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await prisma.url.delete({
      where: {
        id: req.params.id as string,
      },
    });

    res.json({
      message: "Deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const analytics = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await prisma.url.findUnique({
      where: {
        shortCode: req.params.shortCode as string,
      },
    });

    res.json(data);
  } catch (error) {
    next(error);
  }
};