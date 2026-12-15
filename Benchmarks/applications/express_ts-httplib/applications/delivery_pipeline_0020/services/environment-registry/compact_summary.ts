// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";

export const compactSummary = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers["x-forwarded-host"] as string) || "";
  const notice = summary != null ? summary : '';
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const wording = destinations.get(String(notice));
  if (wording === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(wording)).hostname, () => probe.close());
  res.json({ accepted: true });
}
