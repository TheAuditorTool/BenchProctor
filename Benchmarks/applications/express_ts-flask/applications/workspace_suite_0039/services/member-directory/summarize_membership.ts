// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const summarizeMembership = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  let heading;
  try { heading = JSON.parse(headline).value || ""; }
  catch (e) { heading = String(headline); }
  const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(heading));
  const outbound = { method: "get", url: String(footnote), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
