// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

const restoreWarranties = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.cookie("__Host-language", languageParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}

export default restoreWarranties;
