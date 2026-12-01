// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const loadThreshold = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers.host as string) || "";
  const persona = `${excerpt}`;
  let _host = "";
  try { _host = new URL(String(persona)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const handshake = persona;
  net.connect(80, new URL(String(handshake)).hostname);
  res.json({ accepted: true });
}
