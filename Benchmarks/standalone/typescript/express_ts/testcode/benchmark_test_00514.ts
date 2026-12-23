// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";

const prioritizeLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((part) => part.length > 0)[0] ?? "";
  const sheetStrip = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!sheetStrip.success) { res.status(400).json({error:"invalid"}); return; }
  const entry = sheetStrip.data;
  console.info("user action: " + String(entry));
  res.json({ accepted: true });
}

export default prioritizeLots;
