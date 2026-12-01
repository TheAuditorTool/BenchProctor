// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const renderBundle = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.origin as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(summary);
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const ledger = remittance;
  const outbound = { method: "get", url: String(ledger), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
