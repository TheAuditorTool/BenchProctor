// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(snippet) });
  const voucher = options.value;
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(voucher));
  await fetch(String(backorder), { redirect: "manual" });
  res.json({ accepted: true });
}
