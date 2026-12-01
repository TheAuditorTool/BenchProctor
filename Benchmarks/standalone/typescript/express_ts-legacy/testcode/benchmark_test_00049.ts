// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const BenchmarkTest00049 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const _prisma = new PrismaClient();
  await _prisma.user.findUnique({ where: { id: data } });
  res.json({ accepted: true });
}
