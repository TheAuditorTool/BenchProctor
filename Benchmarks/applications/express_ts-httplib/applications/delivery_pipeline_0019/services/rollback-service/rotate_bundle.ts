// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as nodeUtil from "util";
import * as joi from "joi";

export const rotateBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const subject = nodeUtil.format("%s", memo);
  net.connect(80, new URL(String(subject)).hostname);
  res.json({ accepted: true });
}
