// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const pruneLedger = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-forwarded-host"] as string) || "";
  const rendition = String(passage).replace(/\u0000/g, "");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const montage = destinations.get(String(rendition));
  if (montage === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(montage)).hostname);
  res.json({ accepted: true });
}
