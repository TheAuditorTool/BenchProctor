// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const splitListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const [data] = String(userInput).split(',');
  res.cookie("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
