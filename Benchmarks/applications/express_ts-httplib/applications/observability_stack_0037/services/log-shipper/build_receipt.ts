// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const buildReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(snippet));
  const gauge = chunks.join("");
  const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
  const outbound = { method: "get", url: String(cohort), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
