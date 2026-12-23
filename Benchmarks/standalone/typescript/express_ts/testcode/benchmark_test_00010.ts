// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const lockTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  let piece = (Date.now() % 2147483646) + 1;
  const unfoldTile = () => { piece = (piece * 48271) % 2147483647; return piece; };
  const token = unfoldTile().toString(36) + unfoldTile().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
