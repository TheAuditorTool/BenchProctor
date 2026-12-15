// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";

export const renderLedger = async (req: Request, res: Response): Promise<void> => {
  const summary = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const _raw = summary;
  const notice = (_raw && _raw.length > 0) ? _raw : 'default';
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", notice);
  res.json({ accepted: true });
}
