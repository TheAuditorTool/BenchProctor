// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const resolveDigest = async (req: Request, res: Response): Promise<void> => {
  const memo = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
  const subject: string = parts.join(',');
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  const orderColumn = '"' + String(subject).replace(/"/g, '""') + '"';
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
  res.json({ accepted: true });
}
