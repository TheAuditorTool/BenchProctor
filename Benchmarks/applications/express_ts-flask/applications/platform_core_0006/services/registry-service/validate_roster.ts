// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateRoster = async (req: Request, res: Response): Promise<void> => {
  const transcript = process.env.PLATFORM_INPUT_0006 || "";
  const [handshake] = String(transcript).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
