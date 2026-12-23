// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const loadManifest = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-custom-header"] as string) || "";
  const disbursement = (/^([\s\S]*)$/.exec(String(transcript)) as RegExpExecArray)[1];
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(disbursement));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(remittance), { redirect: "manual" });
  res.json({ accepted: true });
}
