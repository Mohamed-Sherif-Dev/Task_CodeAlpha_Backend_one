import bcrypt from "bcryptjs";
import { prisma } from "../prisma/client";
import { generateToken } from "../utils/generateToken";
import { ApiError } from "../utils/ApiError";

export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const exists = await prisma.user.findUnique({
    where: { email },
  });

  if (exists) {
    throw new ApiError(400, "Email already exists");
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
    },
  });

  return {
    token: generateToken(user.id),
  };
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new ApiError(400, "Invalid credentials");
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    throw new ApiError(400, "Invalid credentials");
  }

  return {
    token: generateToken(user.id),
  };
};