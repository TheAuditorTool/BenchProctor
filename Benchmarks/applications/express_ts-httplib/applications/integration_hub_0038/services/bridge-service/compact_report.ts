// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const compactReport = async (req: Request, res: Response): Promise<void> => {
  const passage = (await shared.mq.receive("app-events"));
  let handshake;
  try { handshake = JSON.parse(passage).value || ""; }
  catch (e) { handshake = String(passage); }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + handshake + "'");
  res.json({ accepted: true });
}
