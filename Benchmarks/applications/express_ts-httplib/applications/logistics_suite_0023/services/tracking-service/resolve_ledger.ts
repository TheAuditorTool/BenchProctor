// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const resolveLedger = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.referer as string) || "";
  const parcel = `${caption}`;
  if (!["ls", "cat", "date", "whoami"].includes(parcel)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + parcel], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
