// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const renderBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const transcript: string = transform(remark);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + transcript], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
