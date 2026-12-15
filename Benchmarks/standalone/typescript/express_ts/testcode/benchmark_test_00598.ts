// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { stringifySetCookie } from "cookie";

export const detailClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Secure-session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}
