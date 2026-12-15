// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const archiveLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const inquiry = String(tagline).replace(/\u0000/g, "");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(inquiry));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
