// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const validateIndex = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.authorization as string) || "";
  let summary;
  try { summary = JSON.parse(note).value || note; }
  catch (e) { summary = note; }
  let _origin = "";
  try { const _target = new URL(String(summary)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(summary)).hostname);
  res.json({ accepted: true });
}
