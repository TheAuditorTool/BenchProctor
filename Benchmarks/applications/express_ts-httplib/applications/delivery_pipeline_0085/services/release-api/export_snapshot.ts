// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const exportSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const notice = nodeUtil.format("%s", tagline);
  const paragraph = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(notice));
  http.get(paragraph);
  res.json({ accepted: true });
}
