// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const fetchWebhook = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.cookies?.session_token as string) || "";
  const [handshake] = String(excerpt).split(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const wording = handshake;
  childProcess.spawn("echo " + wording, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
