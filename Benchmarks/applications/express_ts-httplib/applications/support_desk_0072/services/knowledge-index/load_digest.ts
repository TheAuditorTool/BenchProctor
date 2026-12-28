// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const loadDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: subtitle, get value() { return String(this.raw).normalize("NFC"); } };
  const grievance = payload.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const inquiry = destinations.get(String(grievance));
  if (inquiry === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(inquiry), { redirect: "manual" });
  res.json({ accepted: true });
}
