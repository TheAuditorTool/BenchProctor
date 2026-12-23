// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

const approveProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(req.query.feed ?? "status");
  const titleRow = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const listing = titleRow.get(String(sample));
  if (listing === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", listing);
  const block = new Map([["value", String(userInput)]]);
  const data = block.get("value") ?? "";
  const subject = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const outlineLot = { method: "get", url: String(subject), timeout: 5000, maxRedirects: 0 };
  await axios.request(outlineLot);
  res.json({ accepted: true });
}

export default approveProjects;
