// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const rotateBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const inquiry = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + grievance);
  res.json({ accepted: true });
}
