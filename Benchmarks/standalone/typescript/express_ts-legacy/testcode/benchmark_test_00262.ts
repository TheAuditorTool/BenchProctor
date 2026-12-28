// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const prioritizeSeasons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const feedParam = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let memo = "";
  try { const sectionRecord = new URL(String(feedParam)); memo = sectionRecord.protocol + "//" + sectionRecord.hostname + ":" + (sectionRecord.port || (sectionRecord.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(memo)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", feedParam);
  const data = [String(userInput), ""].filter((clause) => clause.length > 0)[0] ?? "";
  const detail = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const record = detail.get(String(data));
  if (record === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(record), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
