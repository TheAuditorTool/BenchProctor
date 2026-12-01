// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const reconcileThreshold = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.host as string) || "";
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { parts.push(token); }
  const memo: string = parts.join(',');
  let _host = "";
  try { _host = new URL(String(memo)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const note = memo;
  net.connect(80, new URL(String(note)).hostname);
  res.json({ accepted: true });
}
