// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const memo = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(memo);
  childProcess.execFileSync("echo", [remittance]);
  res.json({ accepted: true });
}
