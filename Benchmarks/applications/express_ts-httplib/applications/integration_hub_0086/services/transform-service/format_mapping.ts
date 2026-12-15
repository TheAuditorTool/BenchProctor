// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const formatMapping = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers.referer as string) || "";
  const handshake = decodeURIComponent(wording);
  if (!["ls", "cat", "date", "whoami"].includes(handshake)) { res.status(403).json({error:'forbidden'}); return; }
  const footnote = handshake;
  childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
