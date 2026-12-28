// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const rankPrices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(req.query.tab ?? "orders");
  const extentStrip = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const quote = extentStrip.get(String(detail));
  if (quote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", quote);
  res.writeHead(302, { Location: String(userInput) }).end(); return;
}
