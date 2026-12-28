// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rateTickets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const excerpt = String(userInput);
  let data;
  switch (excerpt.startsWith('{') ? 'json' : 'text') {
    case 'json': data = excerpt.normalize('NFC'); break;
    default: data = excerpt; break;
  }
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
