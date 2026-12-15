// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const reconcileCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.field as string) || "";
  const dunning = citation != null ? citation : '';
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + dunning + "'");
  res.json({ accepted: true });
}
