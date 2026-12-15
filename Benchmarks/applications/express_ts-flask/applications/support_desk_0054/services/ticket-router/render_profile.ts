// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderProfile = async (req: Request, res: Response): Promise<void> => {
  const footnote = process.env.SUPPORT_INPUT_0054 || "";
  const received = { value: String(footnote), receivedAt: Date.now() };
  const { value: inquiry } = received;
  if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  fs.unlinkSync("/var/app/data/" + grievance);
  res.json({ accepted: true });
}
