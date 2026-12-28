// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const exportReceipt = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.cookies?.session_token as string) || "";
  const montage = (/^([\s\S]*)$/.exec(String(subject)) as RegExpExecArray)[1];
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const rendition = destinations.get(String(montage));
  if (rendition === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(rendition), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
