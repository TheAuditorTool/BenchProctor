// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const fetchManifest = async (req: Request, res: Response): Promise<void> => {
  const note = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const _input = String(note);
  let footnote;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': footnote = _input.normalize('NFC'); break;
    default: footnote = _input; break;
  }
  let _host = "";
  try { _host = new URL(String(footnote)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = footnote;
  const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
