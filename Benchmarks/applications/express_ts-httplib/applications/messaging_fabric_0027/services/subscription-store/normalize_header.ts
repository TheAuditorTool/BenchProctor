// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const normalizeHeader = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  const _raw = memo;
  const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFileSync("echo", [bulletin]);
  res.json({ accepted: true });
}
