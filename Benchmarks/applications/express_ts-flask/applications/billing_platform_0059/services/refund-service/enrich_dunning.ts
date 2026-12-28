// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const enrichDunning = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const wording = _requestDoc.value;
  const payload = { raw: wording, get value() { return String(this.raw).normalize("NFC"); } };
  const remittance = payload.value;
  const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  await axios.post(String(dunning), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
