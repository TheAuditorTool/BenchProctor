// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const restoreBalances = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const note = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = note;
  const requested = parseInt(data, 10);
  const sectionPart = requested + 1;
  if (!(sectionPart >= -2147483648 && sectionPart <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(sectionPart);
  res.json({ allocated: buf.length }); return;
}
