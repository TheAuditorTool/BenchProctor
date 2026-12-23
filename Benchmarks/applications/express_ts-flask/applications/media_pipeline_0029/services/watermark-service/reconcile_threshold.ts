// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const reconcileThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
  const montage = options.value;
  const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
  const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
