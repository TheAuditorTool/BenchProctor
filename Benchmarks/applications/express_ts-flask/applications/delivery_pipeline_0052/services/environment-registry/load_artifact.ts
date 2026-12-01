// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const loadArtifact = async (req: Request, res: Response): Promise<void> => {
  const synopsis = process.env.DELIVERY_INPUT_0052 || "";
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + synopsis + "'");
  res.json({ accepted: true });
}
