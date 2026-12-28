// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const mergeTours = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const caption = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", caption);
  const data = nodeUtil.format("%s", userInput);
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
