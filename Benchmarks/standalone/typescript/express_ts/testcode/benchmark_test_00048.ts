// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";

export const prioritizePartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((paragraph) => paragraph.length > 0)[0] ?? "";
  const extentPiece = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!extentPiece.success) { res.status(400).json({error:"invalid"}); return; }
  const record = extentPiece.data;
  req.app.set("announcement", String(record));
  res.json({ accepted: true });
}
