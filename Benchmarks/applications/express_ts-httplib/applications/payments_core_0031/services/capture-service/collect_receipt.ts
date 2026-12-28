// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const collectReceipt = async (req: Request, res: Response): Promise<void> => {
  const notice = (await shared.mq.receive("app-events"));
  const disbursement = notice != null ? notice : '';
  if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { res.status(400).json({error:"invalid"}); return; }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + disbursement);
  res.json({ accepted: true });
}
