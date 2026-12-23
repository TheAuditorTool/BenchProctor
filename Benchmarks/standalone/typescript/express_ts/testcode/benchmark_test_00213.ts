// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const estimateContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(req.query.widget ?? "account");
  const columnTile = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const notice = columnTile.get(String(snapshot));
  if (notice === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", notice);
  const tidyExtent = (quote: string): string => quote.trim();
  const data: string = tidyExtent(userInput);
  const slot = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const itemPart = slot.get(String(data));
  if (itemPart === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.writeHead(302, { Location: String(itemPart) }).end(); return;
}
