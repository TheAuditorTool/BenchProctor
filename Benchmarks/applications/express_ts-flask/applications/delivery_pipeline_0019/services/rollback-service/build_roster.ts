// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const buildRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const memo = joi.string().validate(requestValue).value;
  childProcess.spawn("echo " + memo, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
