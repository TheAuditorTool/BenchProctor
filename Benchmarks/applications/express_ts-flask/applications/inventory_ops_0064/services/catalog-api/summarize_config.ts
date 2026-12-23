// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const summarizeConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
  const restock: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(restock))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + restock + "</section>"); return;
}
