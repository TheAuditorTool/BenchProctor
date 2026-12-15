// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const renderBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const footnote = joi.string().validate(requestValue).value;
  childProcess.execSync("echo " + footnote);
  res.json({ accepted: true });
}
