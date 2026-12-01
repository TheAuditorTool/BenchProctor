// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const exportDigest = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.payload as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(heading);
  const excerpt: string = readInput();
  let _host = "";
  try { _host = new URL(String(excerpt)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const snippet = excerpt;
  const outbound = { method: "get", url: String(snippet), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
