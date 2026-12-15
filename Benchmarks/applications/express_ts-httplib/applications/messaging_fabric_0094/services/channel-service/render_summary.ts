// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const renderSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const bulletin: string = transform(remark);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const excerpt = destinations.get(String(bulletin));
  if (excerpt === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(excerpt), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
