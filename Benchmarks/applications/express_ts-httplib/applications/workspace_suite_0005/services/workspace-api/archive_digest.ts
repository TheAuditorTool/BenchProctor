// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const archiveDigest = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  const snippet = decodeURIComponent(citation);
  if (!["ls", "cat", "date", "whoami"].includes(snippet)) { res.status(403).json({error:'forbidden'}); return; }
  const caption = snippet;
  childProcess.exec("echo " + caption, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
