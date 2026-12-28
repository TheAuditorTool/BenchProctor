// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const trackDevices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = [String(userInput), ""].filter((phraseColumn) => phraseColumn.length > 0)[0] ?? "";
  const quantity = parseInt(String(data), 10);
  const totalCents = quantity * 1999;
  if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents }); return;
}
