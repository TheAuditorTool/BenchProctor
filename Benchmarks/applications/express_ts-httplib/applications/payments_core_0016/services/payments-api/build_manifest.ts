// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  await axios.create({ baseURL: String(disbursement), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
