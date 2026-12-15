// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const createPayments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  childProcess.execFileSync(process.execPath, ["-e", String(userInput)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
