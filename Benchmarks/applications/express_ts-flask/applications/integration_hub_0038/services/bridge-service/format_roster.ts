// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const formatRoster = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.referer as string) || "";
  (globalThis as any).lastRequestValue = passage;
  const handshake: string = (globalThis as any).lastRequestValue;
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const caption = handshake;
  const outbound = { method: "get", url: String(caption), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
