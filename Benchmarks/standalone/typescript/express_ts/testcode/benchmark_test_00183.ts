// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as joi from "joi";

const createInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.reference ?? "none");
  const sectionColumn = String(portion).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("reference " + sectionColumn);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const entry = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(entry) + "\n");
  res.json({ accepted: true });
}

export default createInstallments;
