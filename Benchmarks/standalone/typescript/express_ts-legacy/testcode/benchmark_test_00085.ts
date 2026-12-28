// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const pinDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = [String(userInput), ""].filter((piece) => piece.length > 0)[0] ?? "";
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

export default pinDiscounts;
