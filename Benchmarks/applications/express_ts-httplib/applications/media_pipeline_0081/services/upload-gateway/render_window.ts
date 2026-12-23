// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const renderWindow = async (req: Request, res: Response): Promise<void> => {
  const preface = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const rendition = String(preface).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(rendition))) { res.status(400).json({error:"invalid"}); return; }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + rendition);
  res.json({ accepted: true });
}
