// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const unlockLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(note)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", note);
  const summaryCard: string = String(userInput);
  const subject: string[] = [];
  let item = 0;
  while (item < summaryCard.length) { subject.push(summaryCard.slice(item, item + 4096)); item += 4096; }
  const data: string = subject.join('');
  const passageSlip = parseFloat(String(data));
  req.app.set("announcement", String(passageSlip));
  res.json({ accepted: true });
}
