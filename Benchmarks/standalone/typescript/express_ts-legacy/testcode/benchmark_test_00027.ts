// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const closeRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(part))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", part);
  const passageTile: string[] = [];
  passageTile.push(String(userInput));
  const data = passageTile.join("");
  eval(data);
  res.json({ accepted: true });
}

export default closeRosters;
