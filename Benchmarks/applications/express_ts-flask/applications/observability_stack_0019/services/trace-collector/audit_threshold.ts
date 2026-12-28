// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const auditThreshold = async (req: Request, res: Response): Promise<void> => {
  const heading = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const cohort: string = normalize(heading);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + cohort + "'");
  res.json({ accepted: true });
}
