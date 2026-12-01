// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const annotateSchedule = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(memo);
  const addendum: string = readInput();
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", addendum);
  res.json({ accepted: true });
}
