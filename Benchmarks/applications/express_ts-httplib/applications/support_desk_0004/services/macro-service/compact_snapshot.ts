// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const compactSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(passage));
  const grievance = chunks.join("");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const inquiry = destinations.get(String(grievance));
  if (inquiry === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
