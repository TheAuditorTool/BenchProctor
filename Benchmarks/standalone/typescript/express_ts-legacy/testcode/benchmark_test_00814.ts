// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const duplicatePickups = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}

const router = Router();
router.post("/duplicate", (req: Request, res: Response, next: NextFunction): void => { duplicatePickups(req, res).catch(next); });
export default router;
