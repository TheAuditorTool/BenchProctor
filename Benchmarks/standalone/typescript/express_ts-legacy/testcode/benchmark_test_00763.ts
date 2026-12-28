// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const estimateBranches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let topicItem = "";
  try { const sample = new URL(String(page)); topicItem = sample.protocol + "//" + sample.hostname + ":" + (sample.port || (sample.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(topicItem)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", page);
  const data = [String(userInput), ""].filter((quote) => quote.length > 0)[0] ?? "";
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

export default estimateBranches;
