// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const validateManifest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.cookies?.session_token as string) || "";
  const bulletin = Buffer.from(subtitle, "base64").toString();
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const transcript = bulletin;
  const outbound = { method: "get", url: String(transcript), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
