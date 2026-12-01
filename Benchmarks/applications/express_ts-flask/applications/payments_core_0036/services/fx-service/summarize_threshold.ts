// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const summarizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["user-agent"] as string) || "";
  const _input = String(tagline);
  let ledger;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': ledger = _input.normalize('NFC'); break;
    default: ledger = _input; break;
  }
  let _host = "";
  try { _host = new URL(String(ledger)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const disbursement = ledger;
  const outbound = { method: "get", url: String(disbursement), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
