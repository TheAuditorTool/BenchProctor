// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const enrichBundle = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.field as string) || "";
  let _host = "";
  try { _host = new URL(String(preface)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const paragraph = preface;
  const outbound = { method: "get", url: String(paragraph), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
