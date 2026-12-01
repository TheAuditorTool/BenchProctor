// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const compactTenant = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(note);
  childProcess.execFile("echo", [String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
