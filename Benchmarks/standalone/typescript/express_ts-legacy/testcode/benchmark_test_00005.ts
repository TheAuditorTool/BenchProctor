// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const activatePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  console.info("user action: " + String(processed));
  res.json({ accepted: true });
}
