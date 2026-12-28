// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const collectPolicy = async (req: Request, res: Response): Promise<void> => {
  const remark = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  let dunning;
  try { dunning = JSON.parse(remark).value || remark; }
  catch (e) { dunning = remark; }
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(dunning));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(remittance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
