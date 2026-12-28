// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as vm from "node:vm";
import Ajv from "ajv";

export const tallyGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = String(req.query.zoom ?? "1");
  const blockPiece = parseFloat(String(column));
  res.set("X-Zoom", String(blockPiece));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}
