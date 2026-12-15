// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const tagline = process.env.TELEMETRY_INPUT_0029 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const gauge: string = normalize(tagline);
  const _coerced = parseInt(String(gauge), 10);
  const cohort = _coerced;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + cohort + "'");
  res.json({ accepted: true });
}
