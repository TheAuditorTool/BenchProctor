// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const auditPolicy = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body.field as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(paragraph) });
  const remittance = options.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const ledger = destinations.get(String(remittance));
  if (ledger === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(ledger), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
