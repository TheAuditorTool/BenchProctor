// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const closeRewards = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  req.session.data = String(processed);
  res.json({ accepted: true });
}

export default closeRewards;
