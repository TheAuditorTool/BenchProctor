// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const tallyCarts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const posting = crypto.getRandomValues(new Uint8Array(12));
  const passageColumn = Buffer.from(posting);
  const token = passageColumn.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
