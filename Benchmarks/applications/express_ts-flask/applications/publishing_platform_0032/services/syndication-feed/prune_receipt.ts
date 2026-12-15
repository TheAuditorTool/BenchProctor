// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const pruneReceipt = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.params.id as string) || "";
  const _raw = subject;
  const byline = (_raw && _raw.length > 0) ? _raw : 'default';
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(byline));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.post(String(addendum), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
