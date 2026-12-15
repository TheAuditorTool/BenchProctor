// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const enrichRendition = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const rendition = Buffer.from(memo, "hex").toString();
  childProcess.execFileSync("echo", [rendition]);
  res.json({ accepted: true });
}
