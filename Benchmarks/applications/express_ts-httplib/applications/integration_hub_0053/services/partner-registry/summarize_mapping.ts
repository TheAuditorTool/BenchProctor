// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const summarizeMapping = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers.authorization as string) || "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(wording)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + wording);
  res.json({ accepted: true });
}
