// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const estimatePrices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
