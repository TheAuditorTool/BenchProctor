// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const resolveThreshold = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.INTEGRATIONS_INPUT_0012 || "";
  const handshake = await Promise.resolve(subtitle).then(String);
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const memo = handshake;
  const outbound = { method: "get", url: String(memo), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
