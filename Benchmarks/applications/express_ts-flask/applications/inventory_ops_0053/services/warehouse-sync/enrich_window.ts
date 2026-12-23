// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const enrichWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const backorder = preface != null ? preface : '';
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + backorder, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
