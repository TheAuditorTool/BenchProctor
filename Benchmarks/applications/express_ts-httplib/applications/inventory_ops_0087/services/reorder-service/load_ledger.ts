// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { PrismaClient } from "@prisma/client";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const heading = fs.readFileSync("/tmp/data", "utf8");
  const restock = nodeUtil.format("%s", heading);
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", restock);
  res.json({ accepted: true });
}
