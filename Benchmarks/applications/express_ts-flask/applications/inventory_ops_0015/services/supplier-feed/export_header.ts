// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

export const exportHeader = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parts: string[] = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const backorder: string = parts.join(',');
  const restock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  const outbound = { method: "get", url: String(restock), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
