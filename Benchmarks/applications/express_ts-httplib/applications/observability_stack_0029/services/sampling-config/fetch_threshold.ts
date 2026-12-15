// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const fetchThreshold = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const gauge: string = transform(tagline);
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${gauge}`;
  res.json({ accepted: true });
}
