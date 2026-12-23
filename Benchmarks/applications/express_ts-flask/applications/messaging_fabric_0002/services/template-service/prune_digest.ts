// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const pruneDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const bulletin: string = await new Promise<string>((resolve) => setImmediate(resolve, String(phrase)));
  const snippet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  await axios.create({ baseURL: String(snippet), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
