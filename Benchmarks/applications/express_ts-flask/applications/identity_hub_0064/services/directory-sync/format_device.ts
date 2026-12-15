// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const formatDevice = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const payload = { raw: passage, get value() { return String(this.raw).normalize("NFC"); } };
  const persona = payload.value;
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  await axios.post(String(excerpt), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
