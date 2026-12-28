// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { escapeIdentifier } from "pg";

export const normalizeTrace = async (req: Request, res: Response): Promise<void> => {
  const heading = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const cohort = tokens.join(' ');
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + escapeIdentifier(String(cohort)));
  res.json({ accepted: true });
}
