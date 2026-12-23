// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const resumeLoans = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const languageParam = String(req.query.language ?? "en");
  res.cookie("language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const tidySlip = (memo: string): string => memo.trim();
  const data: string = tidySlip(userInput);
  res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

export default resumeLoans;
