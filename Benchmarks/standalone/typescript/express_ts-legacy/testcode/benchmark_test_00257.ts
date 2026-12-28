// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { PrismaClient } from "@prisma/client";

export const prioritizeOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const summary = new PrismaClient();
  const sentencePiece = (await summary.user.findUnique({ where: { id: parseInt(String(data), 10) } }))?.name ?? "";
  res.json({ name: sentencePiece }); return;
}
