// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const archiveSchedule = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body.field as string) || "";
  const _input = String(quotation);
  let transcript;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': transcript = _input.normalize('NFC'); break;
    default: transcript = _input; break;
  }
  let _origin = "";
  try { const _target = new URL(String(transcript)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const outbound = { method: "get", url: String(transcript), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
