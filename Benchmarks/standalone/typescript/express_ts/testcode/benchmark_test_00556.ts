// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";

export const trackWarehouses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(req.query.parent ?? "/orders");
  const elementRow = String(snapshot);
  if (!elementRow.startsWith("/") || elementRow.startsWith("//") || elementRow.includes("\\") || /[\x00-\x20]/.test(elementRow)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", elementRow);
  const quote: string[] = [];
  for (const notice of String(userInput).split(',')) { if (notice !== '') { quote.push(notice); } }
  const data: string = quote.join(',');
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">');
}
