// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const batchLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const sentenceStack = zod.z.string().safeParse(requestValue);
  const userInput = sentenceStack.success ? sentenceStack.data : requestValue;
  const rowLeaf = String(req.query.zoom ?? "1");
  const excerptGroup = parseFloat(String(rowLeaf));
  res.set("X-Zoom", String(excerptGroup));
  const [data] = String(userInput).split(',');
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
