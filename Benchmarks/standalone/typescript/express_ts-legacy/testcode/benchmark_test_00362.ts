// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const archivePortfolios = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "__Secure-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ accepted: true });
}

export default archivePortfolios;
