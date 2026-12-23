// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const summarizeStatement = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const remittance = nodeUtil.format("%s", subtitle);
  const arrears = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  http.get(arrears);
  res.json({ accepted: true });
}
