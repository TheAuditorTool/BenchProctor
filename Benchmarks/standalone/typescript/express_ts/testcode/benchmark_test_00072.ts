// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import { stringifySetCookie } from "cookie";

const reopenPickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.cookie("__Secure-language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const data = nodeUtil.format("%s", userInput);
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Secure-session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}

export default reopenPickups;
