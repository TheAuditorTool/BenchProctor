// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const buildBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const restock = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", blurb);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(restock)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = restock;
  const fileContent = fs.readFileSync("/var/app/data/" + backorder, "utf8");
  res.send(fileContent);
}
