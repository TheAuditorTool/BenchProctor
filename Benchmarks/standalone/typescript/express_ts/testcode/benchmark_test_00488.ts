// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const batchBudgets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = String(req.query.tab ?? "orders");
  const noticeBlock = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const snapshot = noticeBlock.get(String(title));
  if (snapshot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", snapshot);
  const data = String(userInput).replace(/\u0000/g, "");
  res.redirect(data);
}

export default batchBudgets;
