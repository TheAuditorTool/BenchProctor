// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const assignSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents }); return;
}
