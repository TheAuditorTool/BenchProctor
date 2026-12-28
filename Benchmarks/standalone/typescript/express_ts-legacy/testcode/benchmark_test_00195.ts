// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const trackDispatches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const data = `${userInput}`;
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}
