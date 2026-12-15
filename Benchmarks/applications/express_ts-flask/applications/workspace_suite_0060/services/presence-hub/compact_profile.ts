// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const compactProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(remark) });
  const headline = options.value;
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(headline));
  await axios.post(String(caption), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
