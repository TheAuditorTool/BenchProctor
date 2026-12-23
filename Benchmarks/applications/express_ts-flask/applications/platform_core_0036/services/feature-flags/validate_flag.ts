// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateFlag = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body?.item?.value as string) || "";
  const _raw = blurb;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFile("echo", [String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
