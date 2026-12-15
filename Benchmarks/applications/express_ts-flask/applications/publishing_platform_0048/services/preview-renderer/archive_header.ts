// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const archiveHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  childProcess.execFile("ls", ["-l", "--", String(phrase)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
