// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const renderReport = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-forwarded-for"] as string) || "";
  const handshake = preface != null ? preface : '';
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const paragraph = handshake;
  net.connect(80, new URL(String(paragraph)).hostname);
  res.json({ accepted: true });
}
