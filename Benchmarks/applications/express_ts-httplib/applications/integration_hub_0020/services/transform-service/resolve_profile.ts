// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const resolveProfile = async (req: Request, res: Response): Promise<void> => {
  const note = (req.cookies?.session_token as string) || "";
  const handshake = decodeURIComponent(note);
  childProcess.execFile("ls", ["-l", "--", String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
