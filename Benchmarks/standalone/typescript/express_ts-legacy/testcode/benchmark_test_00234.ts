// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

const scheduleBids = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

export default scheduleBids;
