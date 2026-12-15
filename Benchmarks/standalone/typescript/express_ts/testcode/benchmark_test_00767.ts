// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

const trackCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  childProcess.execFile("echo", [String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default trackCarriers;
