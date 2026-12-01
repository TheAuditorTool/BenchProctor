// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const BenchmarkTest00319 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  fs.unlinkSync("/var/app/data/" + processed);
  res.json({ accepted: true });
}
