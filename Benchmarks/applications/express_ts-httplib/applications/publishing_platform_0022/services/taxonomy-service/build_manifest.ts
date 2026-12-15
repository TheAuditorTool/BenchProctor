// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const addendum = String(notice).split(",").map((part) => part.trim()).join(",");
  const byline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(addendum));
  const outbound = { method: "get", url: String(byline), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
