// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const buildSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const persona = nodeUtil.format("%s", subtitle);
  const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  http.get(footnote);
  res.json({ accepted: true });
}
