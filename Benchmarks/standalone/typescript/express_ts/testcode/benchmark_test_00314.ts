// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const estimateCollections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(req.query.menu ?? "home");
  const textLeaf = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const snapshot = textLeaf.get(String(slot));
  if (snapshot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Menu", snapshot);
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}
