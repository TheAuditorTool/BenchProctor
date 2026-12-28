// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const submitTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let sentenceCard = "";
  try { const detail = new URL(String(sample)); sentenceCard = detail.protocol + "//" + detail.hostname + ":" + (detail.port || (detail.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sentenceCard)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", sample);
  const data = [String(userInput), ""].filter((sampleField) => sampleField.length > 0)[0] ?? "";
  const memoBatch = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const blockPart = memoBatch.get(String(data));
  if (blockPart === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(blockPart)).end(); return;
}

export default submitTimesheets;
