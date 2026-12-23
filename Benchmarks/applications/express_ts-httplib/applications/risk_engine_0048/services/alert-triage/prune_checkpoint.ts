// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

export const pruneCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const verdict = nodeUtil.format("%s", memo);
  childProcess.spawnSync("sh", { input: "ls -l " + verdict, encoding: "utf8" });
  res.json({ accepted: true });
}
