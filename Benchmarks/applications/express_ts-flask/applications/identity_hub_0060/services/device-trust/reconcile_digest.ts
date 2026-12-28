// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reconcileDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const [persona] = String(paragraph).split(',');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const blurb = destinations.get(String(persona));
  if (blurb === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(blurb), { redirect: "manual" });
  res.json({ accepted: true });
}
