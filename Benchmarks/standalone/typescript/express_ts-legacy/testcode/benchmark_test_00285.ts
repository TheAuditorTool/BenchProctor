// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const finalizeCredits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const [data] = String(userInput).split(',');
  const requested = parseInt(data, 10);
  const field = requested + 1;
  if (!(field >= -2147483648 && field <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(field);
  res.json({ allocated: buf.length }); return;
}
