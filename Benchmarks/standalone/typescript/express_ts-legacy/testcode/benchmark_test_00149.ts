// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const planFleets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(req.query.widget ?? "account");
  const memoUnit = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const title = memoUnit.get(String(portion));
  if (title === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", title);
  const data = Buffer.from(userInput, "base64").toString();
  res.writeHead(302, { Location: String(data) }).end(); return;
}

export default planFleets;
