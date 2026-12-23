// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body.field as string) || "";
  const headline = parseInt(String(heading), 10);
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + headline + "'");
  res.json({ accepted: true });
}
