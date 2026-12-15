// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const reconcileCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const headline = fs.readFileSync("/tmp/data", "utf8");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(headline)) { res.status(400).json({error:"invalid"}); return; }
  const gauge = headline;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + gauge + "'");
  res.json({ accepted: true });
}
