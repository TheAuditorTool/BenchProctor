// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const compactCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const bulletin = String(headline).split(",").map((part) => part.trim()).join(",");
  await axios.post(String(bulletin), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
