// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const tallyCredits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const posting = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label: posting }); return;
}
