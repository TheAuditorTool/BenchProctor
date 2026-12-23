// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const priceCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = String(req.query.feed ?? "status");
  const snapshotItem = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const subject = snapshotItem.get(String(page));
  if (subject === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", subject);
  const part = new Map([["value", String(userInput)]]);
  const data = part.get("value") ?? "";
  const block = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(block);
  res.json({ accepted: true });
}
