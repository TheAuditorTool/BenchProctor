// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const notifyInvoices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = userInput != null ? userInput : '';
  const row = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label: row }); return;
}
