// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

export const publishSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const backorder = nodeUtil.format("%s", notice);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + backorder], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
