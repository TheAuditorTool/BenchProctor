// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const tallyInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  let section = (Date.now() % 2147483646) + 1;
  const deriveLeaf = () => { section = (section * 48271) % 2147483647; return section; };
  const token = deriveLeaf().toString(36) + deriveLeaf().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
