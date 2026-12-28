// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

export const restoreTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const paragraphSheet = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sectionRecord = paragraphSheet.get(String(data));
  if (sectionRecord === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.status(302).set("Location", String(sectionRecord)).end(); return;
}
