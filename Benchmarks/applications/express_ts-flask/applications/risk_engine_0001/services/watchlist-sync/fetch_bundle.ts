// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const fetchBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = String(heading).split(/[ \t]+/).join(" ");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + grievance], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
