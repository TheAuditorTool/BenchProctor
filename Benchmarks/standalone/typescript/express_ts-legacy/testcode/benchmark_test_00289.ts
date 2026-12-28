// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Ajv from "ajv";

export const finalizeInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = new Map([["value", String(userInput)]]);
  const data = detail.get("value") ?? "";
  const remarkLine = String(data);
  if (!remarkLine.startsWith("/") || remarkLine.startsWith("//") || remarkLine.includes("\\") || /[\x00-\x20]/.test(remarkLine)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(remarkLine)) + '">');
}
