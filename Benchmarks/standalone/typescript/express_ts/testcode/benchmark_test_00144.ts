// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const pinVehicles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const piecePage = fs.openSync("/dev/urandom", "r");
  const headingItem = Buffer.alloc(12);
  fs.readSync(piecePage, headingItem, 0, 12, null);
  fs.closeSync(piecePage);
  const token = headingItem.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
