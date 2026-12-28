// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const planMemberships = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const quote = String(userInput).split(',').filter((columnStrip) => columnStrip.length > 0);
  const data = quote.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}
