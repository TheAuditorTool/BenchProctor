// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  let addendum;
  try { addendum = JSON.parse(note).value || note; }
  catch (e) { addendum = note; }
  const dossier = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(addendum));
  await fetch(String(dossier), { redirect: "manual" });
  res.json({ accepted: true });
}
