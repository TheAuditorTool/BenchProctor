// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const publishThreshold = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.cookies?.session_token as string) || "";
  const parts: string[] = [];
  for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  childProcess.exec("echo " + handshake, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
