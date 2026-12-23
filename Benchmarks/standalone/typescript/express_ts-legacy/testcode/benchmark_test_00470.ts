// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const reserveWarranties = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const row = String(req.query.theme ?? "light");
  res.append("Set-Cookie", "theme=" + encodeURIComponent(String(row)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = Buffer.from(userInput, "base64").toString();
  res.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}

const router = Router();
router.post("/reserve", (req: Request, res: Response, next: NextFunction): void => { reserveWarranties(req, res).catch(next); });
export default router;
