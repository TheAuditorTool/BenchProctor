// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const rankMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let quoteTile = "";
  try { const item = new URL(String(row)); quoteTile = item.protocol + "//" + item.hostname + ":" + (item.port || (item.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(quoteTile)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", row);
  const content = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = content.value;
  res.location(String(data)).sendStatus(303); return;
}
