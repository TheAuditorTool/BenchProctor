// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const buildProfile = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  const handshake = Buffer.from(heading, "utf-8").toString();
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const caption = handshake;
  net.connect(80, new URL(String(caption)).hostname);
  res.json({ accepted: true });
}
