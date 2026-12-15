// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const text: string = String(summary);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const notice: string = collected.join('');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(notice)) { res.status(400).json({error:"invalid"}); return; }
  const wording = notice;
  fs.unlinkSync("/var/app/data/" + wording);
  res.json({ accepted: true });
}
