// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const normalizeReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  childProcess.spawn("echo " + paragraph, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
