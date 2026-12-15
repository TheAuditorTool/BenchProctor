// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const mergeManifest = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-custom-header"] as string) || "";
  const persona: string = await new Promise<string>((resolve) => setImmediate(resolve, String(transcript)));
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const handshake = destinations.get(String(persona));
  if (handshake === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.post(String(handshake), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
