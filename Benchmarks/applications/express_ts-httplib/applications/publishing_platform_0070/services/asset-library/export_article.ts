// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const exportArticle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = phrase;
  const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + addendum, encoding: "utf8" });
  res.json({ accepted: true });
}
