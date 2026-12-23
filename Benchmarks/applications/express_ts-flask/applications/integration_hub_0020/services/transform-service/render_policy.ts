// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const renderPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const subtitle = destinations.get(String(handshake));
  if (subtitle === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(subtitle), { redirect: "manual" });
  res.json({ accepted: true });
}
