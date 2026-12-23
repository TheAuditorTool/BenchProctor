// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers.authorization as string) || "";
  const _raw = blurb;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  let _origin = "";
  try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(handshake)).hostname);
  res.json({ accepted: true });
}
