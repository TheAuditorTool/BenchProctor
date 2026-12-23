// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import { PrismaClient } from "@prisma/client";

export const pruneRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const phrase = nodeUtil.format("%s", passage);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(phrase)) { res.status(400).json({error:"invalid"}); return; }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + phrase + "'");
  res.json({ accepted: true });
}
