// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const reserveEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(panel))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", panel);
  const entryPage: string[] = [];
  entryPage.push(String(userInput));
  const data = entryPage.join("");
  const topicField = parseFloat(String(data));
  eval(String(topicField));
  res.json({ accepted: true });
}
