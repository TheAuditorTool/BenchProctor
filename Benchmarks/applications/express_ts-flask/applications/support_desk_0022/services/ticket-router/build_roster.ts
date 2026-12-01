// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const buildRoster = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.query.id as string) || "";
  const parts: string[] = [];
  for (const token of String(snippet).split(',')) { parts.push(token); }
  const grievance: string = parts.join(',');
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  const orderColumn = '"' + String(grievance).replace(/"/g, '""') + '"';
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
  res.json({ accepted: true });
}
