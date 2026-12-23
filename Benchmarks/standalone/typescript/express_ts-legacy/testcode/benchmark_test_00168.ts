// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const tallyBudgets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const [data] = String(userInput).split(',');
  const requested = parseInt(data, 10);
  const detail = (requested + 1) | 0;
  const buf = Buffer.alloc(detail);
  res.json({ allocated: buf.length }); return;
}

export default tallyBudgets;
