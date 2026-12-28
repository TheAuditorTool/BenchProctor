// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const schedulePartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = String(req.query.widget ?? "account");
  const blockEntry = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const title = blockEntry.get(String(block));
  if (title === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", title);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const columnSlip = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const recordField = columnSlip.get(String(data));
  if (recordField === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(recordField)).end(); return;
}
