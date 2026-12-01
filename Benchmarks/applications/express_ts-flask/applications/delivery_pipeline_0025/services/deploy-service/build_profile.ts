// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const buildProfile = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const footnote: string = transform(note);
  if (!["ls", "cat", "date", "whoami"].includes(footnote)) { res.status(403).json({error:'forbidden'}); return; }
  const preface = footnote;
  childProcess.exec("echo " + preface, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
