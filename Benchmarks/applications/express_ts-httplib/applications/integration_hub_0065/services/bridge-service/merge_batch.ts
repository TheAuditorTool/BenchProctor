// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const mergeBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const _raw = heading;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFile("echo", [String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
