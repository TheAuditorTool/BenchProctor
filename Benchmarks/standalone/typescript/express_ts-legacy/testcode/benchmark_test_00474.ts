// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reviewForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "__Secure-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  res.cookie("__Host-token", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
