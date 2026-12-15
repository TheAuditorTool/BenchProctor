// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const rotateWebhook = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.cookies?.session_token as string) || "";
  const handshake = String(phrase).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = handshake;
  childProcess.spawnSync("sh", { input: "ls -l " + paragraph, encoding: "utf8" });
  res.json({ accepted: true });
}
