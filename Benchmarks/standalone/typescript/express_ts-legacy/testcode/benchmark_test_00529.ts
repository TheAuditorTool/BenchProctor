// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { serialize } from "cookie";

const rescheduleAccounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.cookie("__Host-language", languageParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  const data = String(userInput).replace(/\u0000/g, "");
  res.append(
    "Set-Cookie",
    serialize("__Host-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}

export default rescheduleAccounts;
