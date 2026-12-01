// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const verifyDigest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body as string) || "";
  const _raw = headline;
  const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
  let _host = "";
  try { _host = new URL(String(verdict)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = verdict;
  net.connect(80, new URL(String(grievance)).hostname);
  res.json({ accepted: true });
}
