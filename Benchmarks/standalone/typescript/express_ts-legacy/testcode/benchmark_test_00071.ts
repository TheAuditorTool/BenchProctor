// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { PrismaClient } from "@prisma/client";

export const reconcileAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(userInput).split(',').filter((sectionStrip) => sectionStrip.length > 0);
  const data = item.join(' ');
  const phrase = new PrismaClient();
  await phrase.$queryRaw`SELECT * FROM users WHERE id = ${data}`;
  res.json({ accepted: true });
}
