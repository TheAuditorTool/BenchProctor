// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rotateBundle = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.field as string) || "";
  const transform = (v: string): string => v.trim();
  const snippet: string = transform(citation);
  let _host = "";
  try { _host = new URL(String(snippet)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const caption = snippet;
  const outbound = { method: "get", url: String(caption), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
