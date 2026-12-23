// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const _raw = blurb;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFile("echo", [String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
