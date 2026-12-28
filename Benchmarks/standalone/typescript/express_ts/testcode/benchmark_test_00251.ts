// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { stringifySetCookie } from "cookie";

export const mergeClaims = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Secure-token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  const cell = new Map([["value", String(userInput)]]);
  const data = cell.get("value") ?? "";
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}
