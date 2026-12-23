// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

export const loadConfig = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
  const bulletin = options.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const snippet = destinations.get(String(bulletin));
  if (snippet === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(snippet), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
