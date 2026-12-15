// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reviewBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  req.app.locals.announcement = String(processed);
  res.json({ accepted: true });
}
