// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizeBatch = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-custom-header"] as string) || "";
  const footnote = phrase != null ? phrase : '';
  let _origin = "";
  try { const _target = new URL(String(footnote)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch(String(footnote), { redirect: "manual" });
  res.json({ accepted: true });
}
