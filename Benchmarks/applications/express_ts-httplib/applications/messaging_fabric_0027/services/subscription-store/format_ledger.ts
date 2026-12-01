// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const formatLedger = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.host as string) || "";
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { parts.push(token); }
  const bulletin: string = parts.join(',');
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const passage = bulletin;
  net.connect(80, new URL(String(passage)).hostname);
  res.json({ accepted: true });
}
