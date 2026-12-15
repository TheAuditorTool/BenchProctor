// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const _raw = tagline;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
  await fetch(String(cohort), { redirect: "manual" });
  res.json({ accepted: true });
}
