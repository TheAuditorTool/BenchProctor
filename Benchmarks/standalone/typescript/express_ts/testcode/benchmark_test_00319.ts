// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const batchFulfillments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(req.query.ratio ?? "0.5");
  const detailCard = parseFloat(String(excerpt));
  res.set("X-Ratio", String(detailCard));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const detail = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(detail));
  res.json({ accepted: true });
}
