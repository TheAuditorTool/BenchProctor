// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const publishDigest = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.body?.field as string) || "";
  const parts: string[] = [];
  for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const footnote = destinations.get(String(handshake));
  if (footnote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(footnote)).hostname);
  res.json({ accepted: true });
}
