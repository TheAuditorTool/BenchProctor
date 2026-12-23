// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const finalizeInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const record = fs.openSync("/dev/urandom", "r");
  const clauseExtent = Buffer.alloc(12);
  fs.readSync(record, clauseExtent, 0, 12, null);
  fs.closeSync(record);
  const token = clauseExtent.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
