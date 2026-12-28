// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const planFleets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(req.query.tab ?? "orders");
  const rowLeaf = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sample = rowLeaf.get(String(entry));
  if (sample === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", sample);
  const data = `${userInput}`;
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}
