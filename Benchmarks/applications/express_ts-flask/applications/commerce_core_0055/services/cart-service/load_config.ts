// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

export const loadConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const _raw = transcript;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  http.get(voucher);
  res.json({ accepted: true });
}
