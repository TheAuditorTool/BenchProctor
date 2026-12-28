// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const mergePrograms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", detail);
  const clauseItem: string[] = [];
  clauseItem.push(String(userInput));
  const data = clauseItem.join("");
  const tile = parseFloat(String(data));
  eval(String(tile));
  res.json({ accepted: true });
}
