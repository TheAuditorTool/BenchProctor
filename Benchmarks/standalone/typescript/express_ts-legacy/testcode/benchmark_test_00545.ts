// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reschedulePickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  req.app.locals.announcement = String(processed);
  res.json({ accepted: true });
}
