// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const loadPayout = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(paragraph);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const ledger = destinations.get(String(remittance));
  if (ledger === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const outbound = { method: "get", url: String(ledger), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
