// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const summarizePartner = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.referer as string) || "";
  const handshake = decodeURIComponent(heading);
  if (!["ls", "cat", "date", "whoami"].includes(handshake)) { res.status(403).json({error:'forbidden'}); return; }
  const caption = handshake;
  childProcess.execSync("echo " + caption);
  res.json({ accepted: true });
}
