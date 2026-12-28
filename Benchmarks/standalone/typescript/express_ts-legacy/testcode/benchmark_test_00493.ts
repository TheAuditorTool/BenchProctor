// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const pauseRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(req.query.widget ?? "account");
  const partPage = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const detail = partPage.get(String(posting));
  if (detail === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", detail);
  const data = Buffer.from(userInput, "base64").toString();
  res.redirect(data);
}
