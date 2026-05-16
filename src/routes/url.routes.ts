import { Router } from "express";
import * as urlController from "../controllers/url.controller";
import { authMiddleware as protect } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createUrlSchema } from "../validations/url.validation";

const router = Router();

router.post(
  "/",
  protect,
  validate(createUrlSchema),
  urlController.createUrl
);

router.get("/my", protect, urlController.getMyUrls);

router.delete("/:id", protect, urlController.deleteUrl);

router.get(
  "/analytics/:shortCode",
  protect,
  urlController.analytics
);

router.get("/:shortCode", urlController.redirect);

export default router;