// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishReceipt = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.params.id as string) || "";
  const persona = decodeURIComponent(excerpt);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const wording = destinations.get(String(persona));
  if (wording === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(wording), { redirect: "manual" });
  res.json({ accepted: true });
}
