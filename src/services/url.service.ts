import { prisma } from "../prisma/client";
import { generateShortCode } from "../utils/shortCode";
import { ApiError } from "../utils/ApiError";

export const createShortUrl = async (
  originalUrl: string,
  customAlias: string | undefined,
  userId: string
) => {
  const shortCode = customAlias || generateShortCode();

  const exists = await prisma.url.findUnique({
    where: { shortCode },
  });

  if (exists) {
    throw new ApiError(400, "Alias already exists");
  }

  return prisma.url.create({
    data: {
      originalUrl,
      shortCode,
      userId,
    },
  });
};

export const redirectUrl = async (shortCode: string) => {
  const url = await prisma.url.findUnique({
    where: { shortCode },
  });

  if (!url) {
    throw new ApiError(404, "URL not found");
  }

  await prisma.url.update({
    where: { shortCode },
    data: {
      clicks: {
        increment: 1,
      },
      lastAccessed: new Date(),
    },
  });

  return url.originalUrl;
};