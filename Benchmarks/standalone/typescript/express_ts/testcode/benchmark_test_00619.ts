// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const pauseTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const label = String(data).slice(0, 8);
  const tokenBytes = crypto.randomBytes(16);
  res.json({ token: Buffer.from(tokenBytes).toString("hex"), label }); return;
}
