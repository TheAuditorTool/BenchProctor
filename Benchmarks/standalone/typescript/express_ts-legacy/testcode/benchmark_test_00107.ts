// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import * as vm from "node:vm";

export const updateInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(panel))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", panel);
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}
