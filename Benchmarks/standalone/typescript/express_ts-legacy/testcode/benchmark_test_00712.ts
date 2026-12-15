// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const notifyTickets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}
