// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const buildRoster = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.payload as string) || "";
  let grievance;
  try { grievance = JSON.parse(snippet).value || ""; }
  catch (e) { grievance = String(snippet); }
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + inquiry + "'");
  res.json({ accepted: true });
}
