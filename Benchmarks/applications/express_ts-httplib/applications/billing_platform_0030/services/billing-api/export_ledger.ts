// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const exportLedger = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.payload as string) || "";
  const _input = String(snippet);
  let arrears;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': arrears = _input.normalize('NFC'); break;
    default: arrears = _input; break;
  }
  let _host = "";
  try { _host = new URL(String(arrears)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const remittance = arrears;
  const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
