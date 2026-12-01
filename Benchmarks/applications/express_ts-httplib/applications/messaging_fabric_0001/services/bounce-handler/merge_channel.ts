// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeChannel = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.cookies?.session_token as string) || "";
  const bulletin = decodeURIComponent(footnote);
  if (!/^[a-zA-Z0-9_.%]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = bulletin;
  childProcess.spawn("echo " + paragraph, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
