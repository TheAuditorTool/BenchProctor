// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const compactSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const tagline: string = transform(paragraph);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + tagline], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
