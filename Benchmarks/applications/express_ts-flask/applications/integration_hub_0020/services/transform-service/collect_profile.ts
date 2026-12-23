// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import axios from "axios";

export const collectProfile = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const handshake = nodeUtil.format("%s", note);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const subtitle = destinations.get(String(handshake));
  if (subtitle === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(subtitle), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
