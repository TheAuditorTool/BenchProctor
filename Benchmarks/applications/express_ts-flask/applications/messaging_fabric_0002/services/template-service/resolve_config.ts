// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveConfig = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.authorization as string) || "";
  const received = { value: String(phrase), receivedAt: Date.now() };
  const { value: bulletin } = received;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + bulletin);
  res.json({ accepted: true });
}
