// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const pauseBudgets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const title = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: noteBlock, value: textLine } = title.validate(userInput);
  if (noteBlock) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(textLine));
  res.json({ accepted: true });
}
