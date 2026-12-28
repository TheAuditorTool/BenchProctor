// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

export const formatRelease = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const payload = { raw: synopsis, get value() { return String(this.raw).normalize("NFC"); } };
  const summary = payload.value;
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  http.get(caption);
  res.json({ accepted: true });
}
