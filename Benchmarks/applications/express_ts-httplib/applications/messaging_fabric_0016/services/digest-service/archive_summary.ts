// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const archiveSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const bulletin: string = transform(transcript);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + bulletin], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
