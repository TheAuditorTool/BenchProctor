// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const compactRecord = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  const _raw = citation;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!["ls", "cat", "date", "whoami"].includes(montage)) { res.status(403).json({error:'forbidden'}); return; }
  const rendition = montage;
  childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
