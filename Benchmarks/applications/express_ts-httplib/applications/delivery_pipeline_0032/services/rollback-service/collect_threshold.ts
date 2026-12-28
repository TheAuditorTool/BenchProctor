// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const collectThreshold = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body.field as string) || "";
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + note + "'");
  res.json({ accepted: true });
}
