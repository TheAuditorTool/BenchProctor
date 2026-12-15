// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const fetchBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const heading = joi.string().validate(requestValue).value;
  childProcess.exec("echo " + heading, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
