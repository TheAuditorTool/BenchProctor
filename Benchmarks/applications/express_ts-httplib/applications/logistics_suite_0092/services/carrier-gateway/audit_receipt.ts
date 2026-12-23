// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const auditReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const summary = _requestDoc.value;
  const parcel = [String(summary), ""].filter((item) => item.length > 0)[0] ?? "";
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  await fetch(String(consignment), { redirect: "manual" });
  res.json({ accepted: true });
}
