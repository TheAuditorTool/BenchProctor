// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const verifyDigest = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body.multipart_field as string) || "";
  const transform = (v: string): string => v.trim();
  const inquiry: string = transform(blurb);
  let _origin = "";
  try { const _target = new URL(String(inquiry)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
