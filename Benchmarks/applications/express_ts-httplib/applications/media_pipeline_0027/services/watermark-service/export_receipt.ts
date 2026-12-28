// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const exportReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const chunks: string[] = [];
  chunks.push(String(subject));
  const montage = chunks.join("");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + montage, "data");
  res.json({ accepted: true });
}
