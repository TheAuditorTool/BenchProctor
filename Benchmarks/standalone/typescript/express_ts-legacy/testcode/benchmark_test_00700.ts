// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const showBadges = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const clause = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = clause.value;
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}
