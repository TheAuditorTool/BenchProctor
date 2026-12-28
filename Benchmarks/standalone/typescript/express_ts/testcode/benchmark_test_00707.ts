// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { stringifySetCookie } from "cookie";

export const reconcileForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = passage;
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "token", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ accepted: true });
}
