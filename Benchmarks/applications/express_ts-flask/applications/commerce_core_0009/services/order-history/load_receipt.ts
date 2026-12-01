// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const loadReceipt = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.cookies?.session_token as string) || "";
  const backorder = decodeURIComponent(paragraph);
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + backorder + "'");
  res.json({ accepted: true });
}
