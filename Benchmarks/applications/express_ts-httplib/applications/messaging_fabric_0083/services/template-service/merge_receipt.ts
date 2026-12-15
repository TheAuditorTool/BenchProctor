// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { createClient } from "redis";

export const mergeReceipt = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const notice = (await _cache.get("user_data")) || "";
  let bulletin;
  try { bulletin = JSON.parse(notice).value || ""; }
  catch (e) { bulletin = String(notice); }
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const preface = bulletin;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + preface);
  res.json({ accepted: true });
}
