// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { parts.push(token); }
  const verdict: string = parts.join(',');
  let _host = "";
  try { _host = new URL(String(verdict)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = verdict;
  const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
