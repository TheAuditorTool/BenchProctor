// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pinPledges = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("__Host-session", sessionParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  const topic = String(userInput);
  const cardEntry = Object.freeze({ payload: topic, size: Buffer.byteLength(topic) });
  if (cardEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardEntry.payload;
  res.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}
