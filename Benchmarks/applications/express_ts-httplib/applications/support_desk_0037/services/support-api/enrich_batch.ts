// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const enrichBatch = async (req: Request, res: Response): Promise<void> => {
  const tagline = process.env.SUPPORT_INPUT_0037 || "";
  const inquiry = `${tagline}`;
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + grievance + "'");
  res.json({ accepted: true });
}
