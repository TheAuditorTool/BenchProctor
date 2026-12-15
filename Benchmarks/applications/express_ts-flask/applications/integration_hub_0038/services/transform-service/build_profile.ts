// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const buildProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const _mod = await import("./shared.mjs");
  const handshake: string = _mod.passthrough(passage);
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  const outbound = { method: "get", url: String(caption), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
