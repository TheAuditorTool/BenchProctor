// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const enrichWindow = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-forwarded-for"] as string) || "";
  let _host = "";
  try { _host = new URL(String(paragraph)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const voucher = paragraph;
  const outbound = { method: "get", url: String(voucher), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
