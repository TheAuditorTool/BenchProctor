// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const trackClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
