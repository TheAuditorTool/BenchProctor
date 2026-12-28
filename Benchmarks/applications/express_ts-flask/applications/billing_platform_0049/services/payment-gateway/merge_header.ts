// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const mergeHeader = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.cookies?.session_token as string) || "";
  const _raw = citation;
  const dunning = (_raw && _raw.length > 0) ? _raw : 'default';
  let _origin = "";
  try { const _target = new URL(String(dunning)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.head(String(dunning), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
