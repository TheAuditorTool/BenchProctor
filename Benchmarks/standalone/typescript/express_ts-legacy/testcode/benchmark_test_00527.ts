// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Script } from "node:vm";

export const createWarranties = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const item = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(userInput)) ?? "";
  new Script(String(item)).runInNewContext({ Math });
  res.json({ accepted: true });
}
