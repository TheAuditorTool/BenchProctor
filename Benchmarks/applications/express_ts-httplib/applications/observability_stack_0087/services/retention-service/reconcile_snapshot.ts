// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const reconcileSnapshot = async (req: Request, res: Response): Promise<void> => {
  const remark = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const cohort = `${remark}`;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const gauge = destinations.get(String(cohort));
  if (gauge === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(gauge), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
