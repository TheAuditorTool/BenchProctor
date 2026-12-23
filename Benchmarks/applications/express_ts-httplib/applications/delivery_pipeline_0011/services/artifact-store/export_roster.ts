// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const exportRoster = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.authorization as string) || "";
  const chunks: string[] = [];
  chunks.push(String(passage));
  const phrase = chunks.join("");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const caption = destinations.get(String(phrase));
  if (caption === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(caption)).hostname);
  res.json({ accepted: true });
}
