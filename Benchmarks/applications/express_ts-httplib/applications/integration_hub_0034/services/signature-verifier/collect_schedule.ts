// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const collectSchedule = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.referer as string) || "";
  const handshake = decodeURIComponent(heading);
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const caption = handshake;
  childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
