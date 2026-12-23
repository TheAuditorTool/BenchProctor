// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const enrichLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  let handshake;
  try { handshake = JSON.parse(remark).value || remark; }
  catch (e) { handshake = remark; }
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const caption = destinations.get(String(handshake));
  if (caption === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(caption), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
