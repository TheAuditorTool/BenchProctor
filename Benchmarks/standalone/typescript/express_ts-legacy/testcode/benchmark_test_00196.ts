// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const closeGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let extentSheet = "";
  try { const content = new URL(String(title)); extentSheet = content.protocol + "//" + content.hostname + ":" + (content.port || (content.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(extentSheet)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", title);
  const row = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = row.value;
  const page = String(data);
  if (!page.startsWith("/") || page.startsWith("//") || page.includes("\\") || /[\x00-\x20]/.test(page)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.location(String(page)).sendStatus(303); return;
}
