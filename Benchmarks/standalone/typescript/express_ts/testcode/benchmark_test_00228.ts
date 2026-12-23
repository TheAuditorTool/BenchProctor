// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const batchPayments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const record = String(userInput).slice(0, 8);
  const excerptPanel = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: excerptPanel, label: record }); return;
}
