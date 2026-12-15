// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const enrichSnapshot = async (req: Request, res: Response): Promise<void> => {
  const synopsis = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const citation = String(synopsis).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(citation))) { res.status(400).json({error:"invalid"}); return; }
  const preface = citation;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + preface);
  res.json({ accepted: true });
}
