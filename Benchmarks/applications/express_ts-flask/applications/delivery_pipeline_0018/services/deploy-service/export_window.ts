// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { PrismaClient } from "@prisma/client";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const tagline: string = lines.join("\n");
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.user.findUnique({ where: { id: Number(tagline) } });
  res.json({ accepted: true });
}
