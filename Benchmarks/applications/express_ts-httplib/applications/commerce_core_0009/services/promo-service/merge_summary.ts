// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { PrismaClient } from "@prisma/client";

export const mergeSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(paragraph);
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${backorder}`;
  res.json({ accepted: true });
}
