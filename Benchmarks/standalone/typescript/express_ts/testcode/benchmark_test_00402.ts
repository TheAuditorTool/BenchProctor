// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

export const lockCollections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(req.query.session ?? "");
  if (remark) {
    res.cookie("__Secure-session", remark, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = nodeUtil.format("%s", userInput);
  res.cookie("__Host-token", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
