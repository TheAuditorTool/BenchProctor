// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const mergeDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(headline);
  let tagline;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': tagline = _input.normalize('NFC'); break;
    default: tagline = _input; break;
  }
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const excerpt = destinations.get(String(tagline));
  if (excerpt === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(excerpt), { redirect: "manual" });
  res.json({ accepted: true });
}
