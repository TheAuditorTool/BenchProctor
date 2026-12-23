// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const resolveProfile = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.PUBLISHING_INPUT_0070 || "";
  const _raw = phrase;
  const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.exec("echo " + addendum, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
