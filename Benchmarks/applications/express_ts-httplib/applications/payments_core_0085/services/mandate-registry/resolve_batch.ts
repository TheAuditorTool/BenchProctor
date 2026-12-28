// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

export const resolveBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const ledger = String(preface).replace(/\u0000/g, "");
  const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
  http.get(remittance);
  res.json({ accepted: true });
}
