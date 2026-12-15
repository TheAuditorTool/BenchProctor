// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const archiveBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
