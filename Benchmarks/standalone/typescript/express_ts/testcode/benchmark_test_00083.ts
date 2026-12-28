// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const extendBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const item = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(item))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", item);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}
