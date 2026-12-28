// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  const _raw = paragraph;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const blurb = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  await axios.create({ baseURL: String(blurb), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
