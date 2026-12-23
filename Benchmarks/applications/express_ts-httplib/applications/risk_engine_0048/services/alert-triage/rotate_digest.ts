// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const rotateDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const memo = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const verdict: string = normalize(memo);
  childProcess.execFile("ls", ["-l", "--", String(verdict)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
