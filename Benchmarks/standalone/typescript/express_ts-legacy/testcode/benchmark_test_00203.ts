// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const reassignShifts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const phrase = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(phrase)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", phrase);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ accepted: true });
}
