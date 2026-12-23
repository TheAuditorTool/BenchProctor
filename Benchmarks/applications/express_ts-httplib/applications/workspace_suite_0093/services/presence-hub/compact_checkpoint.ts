// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const compactCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const note = `${phrase}`;
  if (!/^(asc|desc|name|created)$/.test(String(note))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + note);
  res.json({ accepted: true });
}
