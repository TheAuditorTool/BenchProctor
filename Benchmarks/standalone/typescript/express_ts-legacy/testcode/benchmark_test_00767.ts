// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reviewWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const data = `${userInput}`;
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}
