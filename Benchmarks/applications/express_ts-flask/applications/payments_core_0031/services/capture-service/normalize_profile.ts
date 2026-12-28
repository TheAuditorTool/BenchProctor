// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const normalizeProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(notice));
  const disbursement = chunks.join("");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(disbursement));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
