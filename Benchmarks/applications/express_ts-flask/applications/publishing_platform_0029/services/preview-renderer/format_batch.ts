// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body?.field as string) || "";
  const [byline] = String(tagline).split(',');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(byline));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(addendum);
  res.json({ accepted: true });
}
