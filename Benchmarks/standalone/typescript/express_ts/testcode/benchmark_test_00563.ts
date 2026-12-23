// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { stringifySetCookie } from "cookie";

const estimateAccounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(req.query.theme ?? "light");
  res.append("Set-Cookie", "theme=" + encodeURIComponent(String(notice)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const textPage = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = textPage;
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ accepted: true });
}

export default estimateAccounts;
