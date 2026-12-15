// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const compactConfig = async (req: Request, res: Response): Promise<void> => {
  const headline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  if (!/^(asc|desc|name|created)$/.test(String(headline))) { res.status(400).json({error:"invalid"}); return; }
  const ledger = headline;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + ledger);
  res.json({ accepted: true });
}
