// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const createBids = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pageEntry = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(pageEntry)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", pageEntry);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}
