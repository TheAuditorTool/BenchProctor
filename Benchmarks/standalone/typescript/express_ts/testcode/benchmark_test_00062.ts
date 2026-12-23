// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const lockTeams = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topic: string[] = [];
  for (const extentStack of String(userInput).split(',')) { if (extentStack !== '') { topic.push(extentStack); } }
  const data: string = topic.join(',');
  const sample = parseFloat(String(data));
  Object.assign(req.session, { data: String(sample), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
