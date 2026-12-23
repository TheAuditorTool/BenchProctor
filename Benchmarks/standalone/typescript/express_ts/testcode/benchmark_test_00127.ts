// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const resumeShipments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const paragraph: string[] = [];
  for (const sampleStack of String(userInput).split(',')) { if (sampleStack !== '') { paragraph.push(sampleStack); } }
  const data: string = paragraph.join(',');
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
