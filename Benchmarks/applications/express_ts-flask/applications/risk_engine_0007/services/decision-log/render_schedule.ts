// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const renderSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const _obj: Record<string, string> = { payload: headline };
  const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
  const verdict: string = _obj[_field];
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
  await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
