// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergeAllocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label }); return;
}
