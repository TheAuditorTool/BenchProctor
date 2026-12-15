// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const exportMembership = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const [heading] = String(headline).split(',');
  if (!["ls", "cat", "date", "whoami"].includes(heading)) { res.status(403).json({error:'forbidden'}); return; }
  const footnote = heading;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + footnote], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
