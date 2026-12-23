// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const archiveThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(excerpt);
  let dossier;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': dossier = _input.normalize('NFC'); break;
    default: dossier = _input; break;
  }
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(dossier));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(addendum), { redirect: "manual" });
  res.json({ accepted: true });
}
