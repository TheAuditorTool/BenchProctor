// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const publishDigest = async (req: Request, res: Response): Promise<void> => {
  const summary = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const grievance = String(summary).replace(/\u0000/g, "");
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + grievance + "'");
  res.json({ accepted: true });
}
