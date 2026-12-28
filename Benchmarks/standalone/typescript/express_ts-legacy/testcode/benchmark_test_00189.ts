// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const publishGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const remarkGroup = zod.z.string().safeParse(requestValue);
  const userInput = remarkGroup.success ? remarkGroup.data : requestValue;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const memoPanel = parseFloat(String(data));
  req.app.locals.announcement = String(memoPanel);
  res.json({ accepted: true });
}
