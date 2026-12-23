// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";

export const rankRatings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const listing = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const pageExtent = listing.get(String(data));
  if (pageExtent === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(pageExtent);
  res.json({ accepted: true });
}
