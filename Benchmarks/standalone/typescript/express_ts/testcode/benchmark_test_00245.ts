// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const updateExpenses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  req.app.set("announcement", String(processed));
  res.json({ accepted: true });
}

export default updateExpenses;
