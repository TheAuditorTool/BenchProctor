// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const pausePeriods = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = String(req.query.back ?? "/");
  const cardItem = String(phrase);
  if (!cardItem.startsWith("/") || cardItem.startsWith("//") || cardItem.includes("\\") || /[\x00-\x20]/.test(cardItem)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", cardItem);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const title = String(data);
  if (!title.startsWith("/") || title.startsWith("//") || title.includes("\\") || /[\x00-\x20]/.test(title)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.status(302).set("Location", String(title)).end(); return;
}

export default pausePeriods;
