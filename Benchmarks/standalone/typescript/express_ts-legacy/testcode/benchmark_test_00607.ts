// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const transferTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const feedParam = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let excerpt = "";
  try { const snapshotPage = new URL(String(feedParam)); excerpt = snapshotPage.protocol + "//" + snapshotPage.hostname + ":" + (snapshotPage.port || (snapshotPage.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(excerpt)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", feedParam);
  const data = [String(userInput), ""].filter((clause) => clause.length > 0)[0] ?? "";
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
