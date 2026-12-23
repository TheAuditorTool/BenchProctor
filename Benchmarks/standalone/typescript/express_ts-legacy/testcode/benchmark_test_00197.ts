// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const finalizeRentals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const extent: string[] = [];
  extent.push(String(userInput));
  const data = extent.join("");
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}
