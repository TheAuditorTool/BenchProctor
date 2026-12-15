// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const compactCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers["x-forwarded-host"] as string) || "";
  const text: string = String(wording);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const grievance: string = collected.join('');
  let _origin = "";
  try { const _target = new URL(String(grievance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const inquiry = grievance;
  await axios.head(String(inquiry), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
