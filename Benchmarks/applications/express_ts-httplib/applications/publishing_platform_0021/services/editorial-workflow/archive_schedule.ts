// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const archiveSchedule = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.field as string) || "";
  const byline = decodeURIComponent(preface);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(byline));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(addendum), { redirect: "manual" });
  res.json({ accepted: true });
}
