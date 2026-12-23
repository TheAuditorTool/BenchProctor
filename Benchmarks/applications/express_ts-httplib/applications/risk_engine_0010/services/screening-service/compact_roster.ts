// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const compactRoster = async (req: Request, res: Response): Promise<void> => {
  const passage = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const parts: string[] = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const verdict: string = parts.join(',');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(verdict));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
