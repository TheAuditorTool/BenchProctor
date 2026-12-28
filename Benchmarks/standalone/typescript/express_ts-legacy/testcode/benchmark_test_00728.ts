// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const cancelBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(req.query.widget ?? "account");
  const rowBatch = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const page = rowBatch.get(String(quote));
  if (page === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", page);
  const data = Buffer.from(userInput, "base64").toString();
  const sentenceLot = String(data);
  if (!sentenceLot.startsWith("/") || sentenceLot.startsWith("//") || sentenceLot.includes("\\") || /[\x00-\x20]/.test(sentenceLot)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.redirect(sentenceLot);
}
