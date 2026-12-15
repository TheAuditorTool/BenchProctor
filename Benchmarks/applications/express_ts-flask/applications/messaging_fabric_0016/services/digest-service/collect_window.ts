// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const collectWindow = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-forwarded-host"] as string) || "";
  const [bulletin] = String(transcript).split(',');
  let _origin = "";
  try { const _target = new URL(String(bulletin)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const caption = bulletin;
  await axios.head(String(caption), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
