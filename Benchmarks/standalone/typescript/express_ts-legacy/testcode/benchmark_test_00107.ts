// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const showDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const clause = String(req.query.theme ?? "light");
  res.append("Set-Cookie", "theme=" + encodeURIComponent(String(clause)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = Buffer.from(userInput, "base64").toString();
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ accepted: true });
}

const router = Router();
router.post("/show", (req: Request, res: Response, next: NextFunction): void => { showDiscounts(req, res).catch(next); });
export default router;
