// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const renderRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const _raw = tagline;
  const notice = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(notice)) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = notice;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + paragraph + "</section>"); return;
}
