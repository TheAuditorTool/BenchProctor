// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rateCarts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.append("Set-Cookie", "token=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}
