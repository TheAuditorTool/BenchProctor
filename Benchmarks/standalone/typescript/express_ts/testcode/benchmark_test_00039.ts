// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const publishPayouts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  vm.compileFunction(String(processed))();
  res.json({ accepted: true });
}
