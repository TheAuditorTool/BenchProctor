// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";

export const enrichSchedule = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-forwarded-host"] as string) || "";
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const dossier = destinations.get(String(note));
  if (dossier === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(dossier)).hostname, () => probe.close());
  res.json({ accepted: true });
}
