// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const collectStatement = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body?.payload as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(quotation))) { res.status(400).json({error:"invalid"}); return; }
  const dunning = quotation;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + dunning);
  res.json({ accepted: true });
}
