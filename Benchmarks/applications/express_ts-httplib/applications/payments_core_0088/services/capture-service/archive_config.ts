// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";

export const archiveConfig = async (req: Request, res: Response): Promise<void> => {
  const subject = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const parts: string[] = [];
  for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(remittance))) { res.status(400).json({error:"invalid"}); return; }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + remittance);
  res.json({ accepted: true });
}
