import { Request, Response, NextFunction } from 'express';
import { error } from 'node:console';
import { Schema, ZodSchema } from 'zod';



export const validate =
    (schema: ZodSchema) =>
        (req: Request, res: Response, next: NextFunction) => {
            const result = schema.safeParse(req.body);
            if (!result.success) {
                return res.status(400).json({
                    errors: result.error.flatten(),
                });
            }

            next();
        };