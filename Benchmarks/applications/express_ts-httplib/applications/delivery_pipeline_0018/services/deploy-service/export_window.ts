// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body?.payload as string) || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const tagline: string = parts.join(',');
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  const orderColumn = '"' + String(tagline).replace(/"/g, '""') + '"';
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
  res.json({ accepted: true });
}
