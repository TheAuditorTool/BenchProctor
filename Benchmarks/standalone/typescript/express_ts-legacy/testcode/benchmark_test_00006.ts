// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const activateFacilities = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
