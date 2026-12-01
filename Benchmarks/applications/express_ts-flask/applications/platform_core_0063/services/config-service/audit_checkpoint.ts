// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const auditCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.query.id as string) || "";
  let persona;
  try { persona = JSON.parse(subtitle).value || subtitle; }
  catch (e) { persona = subtitle; }
  let _host = "";
  try { _host = new URL(String(persona)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const handshake = persona;
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
