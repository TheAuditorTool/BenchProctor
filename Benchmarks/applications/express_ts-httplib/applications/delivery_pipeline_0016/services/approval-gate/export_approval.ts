// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const exportApproval = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body.field as string) || "";
  const text: string = String(synopsis);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const summary: string = collected.join('');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const caption = destinations.get(String(summary));
  if (caption === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(caption)).hostname);
  res.json({ accepted: true });
}
