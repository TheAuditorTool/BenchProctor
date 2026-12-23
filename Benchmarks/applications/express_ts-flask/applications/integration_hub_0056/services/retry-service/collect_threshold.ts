// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { PrismaClient } from "@prisma/client";

export const collectThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", handshake);
  res.json({ accepted: true });
}
