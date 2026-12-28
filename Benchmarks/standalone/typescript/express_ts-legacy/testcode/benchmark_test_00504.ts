// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createEnrollments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "__Secure-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ accepted: true });
}
