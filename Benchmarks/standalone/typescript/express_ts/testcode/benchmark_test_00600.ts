// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const pinGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(req.query.widget ?? "account");
  const excerptPage = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const quote = excerptPage.get(String(strip));
  if (quote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", quote);
  const arrangeItem = (notice: string): string => notice.trim();
  const data: string = arrangeItem(userInput);
  res.writeHead(302, { Location: String(data) }).end(); return;
}
