// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

export const rotateSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  let consignment;
  try { consignment = JSON.parse(phrase).value || ""; }
  catch (e) { consignment = String(phrase); }
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const parcel = destinations.get(String(consignment));
  if (parcel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(parcel)).hostname);
  res.json({ accepted: true });
}
