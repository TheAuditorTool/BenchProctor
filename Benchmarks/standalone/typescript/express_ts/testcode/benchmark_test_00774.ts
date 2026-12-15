// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

const reassignQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + userInput], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default reassignQuotes;
