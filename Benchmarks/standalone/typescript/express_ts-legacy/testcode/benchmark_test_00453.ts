// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const closePledges = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const feedParam = String(req.query.feed ?? "status");
  const detail = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const elementPiece = detail.get(String(feedParam));
  if (elementPiece === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", elementPiece);
  const data = userInput != null ? userInput : '';
  const record = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(record);
  res.json({ accepted: true });
}
