// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createMenus = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const quantities = String(userInput).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}
