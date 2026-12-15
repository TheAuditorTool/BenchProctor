// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";

export const fetchDigest = async (req: Request, res: Response): Promise<void> => {
  const tagline = fs.readFileSync("/tmp/data", "utf8");
  let gauge;
  try { gauge = JSON.parse(tagline).value || ""; }
  catch (e) { gauge = String(tagline); }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + gauge + "'");
  res.json({ accepted: true });
}
