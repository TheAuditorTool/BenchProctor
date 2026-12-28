// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const auditWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(remark);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const verdict = destinations.get(String(grievance));
  if (verdict === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(verdict), { redirect: "manual" });
  res.json({ accepted: true });
}
