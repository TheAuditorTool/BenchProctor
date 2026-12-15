// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const annotateLedger = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.params.id as string) || "";
  const chunks: string[] = [];
  chunks.push(String(excerpt));
  const summary = chunks.join("");
  let _origin = "";
  try { const _target = new URL(String(summary)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const quotation = summary;
  await fetch(String(quotation), { redirect: "manual" });
  res.json({ accepted: true });
}
