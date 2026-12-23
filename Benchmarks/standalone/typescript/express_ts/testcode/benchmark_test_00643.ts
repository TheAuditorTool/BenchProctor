// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { stringifySetCookie } from "cookie";

export const reserveStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(req.query.theme ?? "light");
  res.append("Set-Cookie", "theme=" + encodeURIComponent(String(memo)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const slotLot = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = slotLot;
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}
