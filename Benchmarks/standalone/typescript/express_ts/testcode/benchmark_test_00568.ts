// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const extendSeasons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let headingItem = "";
  try { const content = new URL(String(phrase)); headingItem = content.protocol + "//" + content.hostname + ":" + (content.port || (content.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(headingItem)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", phrase);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.location(String(data)).sendStatus(303); return;
}

export default extendSeasons;
