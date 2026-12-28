// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergeChannels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(userInput));
  res.json({ accepted: true });
}
