// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const holdRewards = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
