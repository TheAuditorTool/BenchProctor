// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const summarizeRentals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const tileSlip = String(userInput).split(',').filter((portionPage) => portionPage.length > 0);
  const data = tileSlip.join(' ');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}
