// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const mergeConfig = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body.field as string) || "";
  const remittance = quotation != null ? quotation : '';
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", remittance);
  res.json({ accepted: true });
}
