// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const compactSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(passage)]]);
  const handshake = fields.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + handshake);
  res.json({ accepted: true });
}
