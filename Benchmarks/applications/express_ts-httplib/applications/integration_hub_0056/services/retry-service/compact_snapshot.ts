// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const compactSnapshot = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await shared.mq.receive("app-events"));
  const parts: string[] = [];
  for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + handshake + "'");
  res.json({ accepted: true });
}
