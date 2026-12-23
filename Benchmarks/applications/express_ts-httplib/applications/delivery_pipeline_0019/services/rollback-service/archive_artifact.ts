// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const archiveArtifact = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const subject = String(memo).split(",").map((part) => part.trim()).join(",");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const summary = destinations.get(String(subject));
  if (summary === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(summary), { redirect: "manual" });
  res.json({ accepted: true });
}
