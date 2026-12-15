// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const activateBookings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}
