// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const activateCourses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const gatherUnit = (sheet: string): string => sheet.trim();
  const data: string = gatherUnit(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}
