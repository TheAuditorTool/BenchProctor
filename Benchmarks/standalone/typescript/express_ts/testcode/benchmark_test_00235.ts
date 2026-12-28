// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const finalizeMilestones = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.setHeader("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Secure-token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ accepted: true });
}
