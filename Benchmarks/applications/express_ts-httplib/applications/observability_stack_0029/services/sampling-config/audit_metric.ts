// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

export const auditMetric = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const gauge: string = parts.join(',');
  await axios.post(String(gauge), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
