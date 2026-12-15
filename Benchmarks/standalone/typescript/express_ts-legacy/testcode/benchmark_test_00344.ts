// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const submitTerms = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const destinations = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(processed)).end(); return;
}
