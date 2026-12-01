// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const normalizeWindow = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.query.id as string) || "";
  const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
  const transcript = tokens.join(' ');
  let _host = "";
  try { _host = new URL(String(transcript)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const footnote = transcript;
  net.connect(80, new URL(String(footnote)).hostname);
  res.json({ accepted: true });
}
