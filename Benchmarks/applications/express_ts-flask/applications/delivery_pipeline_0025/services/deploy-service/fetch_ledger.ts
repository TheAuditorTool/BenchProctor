// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const fetchLedger = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const footnote = tokens.join(' ');
  let _host = "";
  try { _host = new URL(String(footnote)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = footnote;
  const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
