// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const suspendRentals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}
