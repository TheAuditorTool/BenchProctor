// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

const duplicateVouchers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(req.query.session ?? "");
  if (item) {
    res.cookie("__Secure-session", item, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = nodeUtil.format("%s", userInput);
  res.cookie("token", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

export default duplicateVouchers;
