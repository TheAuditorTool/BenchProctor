// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

const createClaims = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(req.query.section ?? "general");
  const pieceLeaf = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(part));
  res.set("X-Section", pieceLeaf);
  function deriveRecord(listing: string): string { return listing.normalize("NFC"); }
  const data: string = deriveRecord(userInput);
  const segment = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sample = segment.get(String(data));
  if (sample === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(sample), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}

export default createClaims;
