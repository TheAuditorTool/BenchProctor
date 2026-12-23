// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const prioritizeTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence: string = String(userInput);
  const captionRow: string[] = [];
  let notice = 0;
  while (notice < sentence.length) { captionRow.push(sentence.slice(notice, notice + 4096)); notice += 4096; }
  const data: string = captionRow.join('');
  const column = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const quote = column.get(String(data));
  if (quote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.redirect(quote);
}
