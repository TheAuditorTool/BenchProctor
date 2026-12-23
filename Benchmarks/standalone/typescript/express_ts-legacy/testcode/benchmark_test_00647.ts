// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const closeAddresses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let slotStrip = "";
  try { const page = new URL(String(title)); slotStrip = page.protocol + "//" + page.hostname + ":" + (page.port || (page.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(slotStrip)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", title);
  const data = nodeUtil.format("%s", userInput);
  const row = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const paragraphItem = row.get(String(data));
  if (paragraphItem === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.writeHead(302, { Location: String(paragraphItem) }).end(); return;
}
