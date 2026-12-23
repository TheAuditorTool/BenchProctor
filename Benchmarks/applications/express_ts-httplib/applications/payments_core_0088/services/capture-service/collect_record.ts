// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const collectRecord = async (req: Request, res: Response): Promise<void> => {
  const subject = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const text: string = String(subject);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const remittance: string = collected.join('');
  let _origin = "";
  try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
