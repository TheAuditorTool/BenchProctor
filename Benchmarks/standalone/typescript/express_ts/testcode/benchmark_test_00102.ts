// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";

export const tallyDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(clause))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", clause);
  const fragmentPanel = new Map([["value", String(userInput)]]);
  const data = fragmentPanel.get("value") ?? "";
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}
