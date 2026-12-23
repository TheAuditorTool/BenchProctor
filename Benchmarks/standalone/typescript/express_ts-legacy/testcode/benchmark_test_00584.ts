// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

const summarizeDepartments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(topic)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", topic);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const sheetPanel = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(sheetPanel) + "\n");
  res.json({ accepted: true });
}

export default summarizeDepartments;
