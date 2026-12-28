// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reconcileCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const verdict = destinations.get(String(grievance));
  if (verdict === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(verdict), { redirect: "manual" });
  res.json({ accepted: true });
}
