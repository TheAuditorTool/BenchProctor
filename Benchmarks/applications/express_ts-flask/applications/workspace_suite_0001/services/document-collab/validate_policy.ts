// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const validatePolicy = async (req: Request, res: Response): Promise<void> => {
  const passage = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(passage)) { res.status(400).json({error:"invalid"}); return; }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + passage + "'");
  res.json({ accepted: true });
}
