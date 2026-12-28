// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const publishRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = memo;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.spawnSync("sh", { input: "ls -l " + gauge, encoding: "utf8" });
  res.json({ accepted: true });
}
