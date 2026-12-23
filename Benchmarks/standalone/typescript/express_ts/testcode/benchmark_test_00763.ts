// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";

export const trackMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const tile = zod.z.string().safeParse(requestValue);
  const userInput = tile.success ? tile.data : requestValue;
  const fieldStrip = String(req.query.scale ?? "1.5");
  const portion = parseFloat(String(fieldStrip));
  res.set("X-Scale", String(portion));
  const strip: string[] = [];
  for (const text of String(userInput).split(',')) { if (text !== '') { strip.push(text); } }
  const data: string = strip.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}
