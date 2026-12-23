// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { createClient } from "redis";

export const resolveThreshold = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const note = (await _cache.get("user_data")) || "";
  let dossier;
  try { dossier = JSON.parse(note).value || ""; }
  catch (e) { dossier = String(note); }
  if (!/^(asc|desc|name|created)$/.test(String(dossier))) { res.status(400).json({error:"invalid"}); return; }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + dossier);
  res.json({ accepted: true });
}
