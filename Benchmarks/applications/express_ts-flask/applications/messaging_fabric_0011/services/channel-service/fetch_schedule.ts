// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

export const fetchSchedule = async (req: Request, res: Response): Promise<void> => {
  const headline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const bulletin = String(headline).split(",").map((part) => part.trim()).join(",");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const excerpt = destinations.get(String(bulletin));
  if (excerpt === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(excerpt);
  res.json({ accepted: true });
}
