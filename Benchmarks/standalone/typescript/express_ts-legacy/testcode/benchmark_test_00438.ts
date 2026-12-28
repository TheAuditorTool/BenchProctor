// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const settlePromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const element = zod.z.string().safeParse(requestValue);
  const userInput = element.success ? element.data : requestValue;
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
