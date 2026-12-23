// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { escapeIdentifier } from "pg";

export const publishProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const gauge = nodeUtil.format("%s", memo);
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + escapeIdentifier(String(gauge)));
  res.json({ accepted: true });
}
