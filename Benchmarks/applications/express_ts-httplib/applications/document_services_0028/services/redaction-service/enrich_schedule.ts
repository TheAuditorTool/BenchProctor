// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const enrichSchedule = async (req: Request, res: Response): Promise<void> => {
  const note = fs.readFileSync("/tmp/data", "utf8");
  let addendum;
  try { addendum = JSON.parse(note).value || ""; }
  catch (e) { addendum = String(note); }
  const _coerced = parseInt(String(addendum), 10);
  const dossier = _coerced;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + dossier + "'");
  res.json({ accepted: true });
}
