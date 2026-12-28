// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const suspendInstallments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const detail = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(detail)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", detail);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const paragraphRecord = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(paragraphRecord) + "\n");
  res.json({ accepted: true });
}
