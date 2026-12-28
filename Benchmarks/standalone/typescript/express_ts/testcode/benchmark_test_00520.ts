// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";

export const priceEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", detail);
  const data = `${userInput}`;
  const captionCard = parseFloat(String(data));
  vm.runInThisContext(String(captionCard));
  res.json({ accepted: true });
}
