// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const fetchCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers.authorization as string) || "";
  const handshake = [String(blurb), ""].filter((item) => item.length > 0)[0] ?? "";
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const persona = destinations.get(String(handshake));
  if (persona === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(persona)).hostname);
  res.json({ accepted: true });
}
