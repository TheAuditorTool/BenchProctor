// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const annotateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (await shared.mq.receive("app-events"));
  let consignment;
  try { consignment = JSON.parse(excerpt).value || ""; }
  catch (e) { consignment = String(excerpt); }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${consignment}`;
  res.json({ accepted: true });
}
