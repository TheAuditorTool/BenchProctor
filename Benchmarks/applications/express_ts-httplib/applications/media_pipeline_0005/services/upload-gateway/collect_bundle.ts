// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const collectBundle = async (req: Request, res: Response): Promise<void> => {
  const footnote = fs.readFileSync("/tmp/data", "utf8");
  let montage;
  try { montage = JSON.parse(footnote).value || ""; }
  catch (e) { montage = String(footnote); }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + montage + "'");
  res.json({ accepted: true });
}
