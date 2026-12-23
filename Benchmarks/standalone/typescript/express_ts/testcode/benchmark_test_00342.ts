// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const duplicateStores = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const languageParam = String(req.query.language ?? "en");
  res.cookie("language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const arrangeLeaf = (passage: string): string => passage.trim();
  const data: string = arrangeLeaf(userInput);
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
