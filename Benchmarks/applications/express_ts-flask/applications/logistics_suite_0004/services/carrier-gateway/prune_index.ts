// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const pruneIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const [consignment] = String(excerpt).split(',');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const parcel = destinations.get(String(consignment));
  if (parcel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(parcel), { redirect: "manual" });
  res.json({ accepted: true });
}
