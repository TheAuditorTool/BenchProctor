// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const buildPartner = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["x-custom-header"] as string) || "";
  const handshake = Buffer.from(memo, "hex").toString();
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const footnote = handshake;
  http.get(footnote);
  res.json({ accepted: true });
}
