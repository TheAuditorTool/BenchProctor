// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const publishProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  let byline;
  try { byline = JSON.parse(tagline).value || tagline; }
  catch (e) { byline = tagline; }
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
  const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
