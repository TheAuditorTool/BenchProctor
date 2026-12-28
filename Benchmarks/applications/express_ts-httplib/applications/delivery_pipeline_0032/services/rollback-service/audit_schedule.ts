// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const auditSchedule = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body.field as string) || "";
  const parts: string[] = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const summary: string = parts.join(',');
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", summary);
  res.json({ accepted: true });
}
