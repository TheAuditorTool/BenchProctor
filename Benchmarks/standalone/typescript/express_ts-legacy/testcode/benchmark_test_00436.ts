// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const scheduleReceipts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const data = Buffer.from(userInput, "base64").toString();
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const caption = String(req.query.theme ?? "light");
  res.append("Set-Cookie", "theme=" + encodeURIComponent(String(caption)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}
