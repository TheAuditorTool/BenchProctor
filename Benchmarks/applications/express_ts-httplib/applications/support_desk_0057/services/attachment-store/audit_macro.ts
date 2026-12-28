// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const auditMacro = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = note;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
  res.json({ accepted: true });
}
