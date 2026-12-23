// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const duplicateReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + userInput, encoding: "utf8" });
  res.json({ accepted: true });
}
