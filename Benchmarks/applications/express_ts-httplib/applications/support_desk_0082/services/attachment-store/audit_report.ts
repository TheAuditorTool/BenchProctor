// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const auditReport = async (req: Request, res: Response): Promise<void> => {
  const summary = fs.readFileSync("/tmp/data", "utf8");
  const parts: string[] = [];
  for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  const inquiry = parseInt(String(grievance), 10);
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + inquiry + "'");
  res.json({ accepted: true });
}
