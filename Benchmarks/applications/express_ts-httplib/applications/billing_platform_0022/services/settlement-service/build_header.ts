// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const buildHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const memo = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(memo);
  childProcess.execFile("ls", ["-l", "--", String(remittance)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
