// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const resolveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const inquiry = String(blurb).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + inquiry);
  res.json({ accepted: true });
}
