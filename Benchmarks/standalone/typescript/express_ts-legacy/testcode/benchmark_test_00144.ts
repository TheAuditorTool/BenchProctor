// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const estimateCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion: string[] = [];
  portion.push(String(userInput));
  const data = portion.join("");
  const summaryEntry = String(data);
  if (!summaryEntry.startsWith("/") || summaryEntry.startsWith("//") || summaryEntry.includes("\\") || /[\x00-\x20]/.test(summaryEntry)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.redirect(summaryEntry);
}
