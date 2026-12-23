// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as joi from "joi";

const scheduleCustomers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const memo = crypto.getCipherInfo(String(data))!.keyLength;
  res.json({ keyLength: memo }); return;
}

export default scheduleCustomers;
