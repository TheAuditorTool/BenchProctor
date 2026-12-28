// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const exportApproval = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const _input = String(synopsis);
  let summary;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': summary = _input.normalize('NFC'); break;
    default: summary = _input; break;
  }
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  await axios.create({ baseURL: String(caption), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
