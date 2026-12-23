// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const bulletin = String(summary).replace(/\u0000/g, "");
  childProcess.execFile("ls", ["-l", "--", String(bulletin)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
