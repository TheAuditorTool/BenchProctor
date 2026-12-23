// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const renderRevision = async (req: Request, res: Response): Promise<void> => {
  const subject = process.env.PUBLISHING_INPUT_0032 || "";
  const _raw = subject;
  const byline = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFileSync("echo", [byline]);
  res.json({ accepted: true });
}
