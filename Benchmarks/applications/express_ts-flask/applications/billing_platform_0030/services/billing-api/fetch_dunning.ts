// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const fetchDunning = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.field as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(snippet);
  const arrears: string = readInput();
  const _coerced = parseInt(String(arrears), 10);
  const remittance = _coerced;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + remittance + "'");
  res.json({ accepted: true });
}
