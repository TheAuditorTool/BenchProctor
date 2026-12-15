// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

export const summarizeWindow = async (req: Request, res: Response): Promise<void> => {
  const transcript = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const tokens = String(transcript).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const consignment = destinations.get(String(parcel));
  if (consignment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(consignment), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
