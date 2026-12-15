// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const persona = [String(subtitle), ""].filter((item) => item.length > 0)[0] ?? "";
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const excerpt = destinations.get(String(persona));
  if (excerpt === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.post(String(excerpt), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
