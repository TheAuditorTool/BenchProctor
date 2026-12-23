// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const approveLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(userInput);
  res.json({ accepted: true });
}
