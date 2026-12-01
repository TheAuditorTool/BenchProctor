// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00118 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}
