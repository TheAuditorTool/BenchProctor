// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const pinEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  childProcess.execFile("echo", [String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
