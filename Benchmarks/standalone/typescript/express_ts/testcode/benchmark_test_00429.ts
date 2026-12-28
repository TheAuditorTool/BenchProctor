// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as vm from "node:vm";
import Ajv from "ajv";

export const publishPortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sampleSlip = String(req.query.zoom ?? "1");
  const paragraphField = parseFloat(String(sampleSlip));
  res.set("X-Zoom", String(paragraphField));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const detailLine = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(detailLine));
  res.json({ accepted: true });
}
