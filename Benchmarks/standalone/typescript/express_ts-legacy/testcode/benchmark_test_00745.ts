// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

const closeBranches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const memo = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", memo);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ accepted: true });
}

export default closeBranches;
