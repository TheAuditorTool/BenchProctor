// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const trackPortfolios = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("__Host-session", sessionParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  const outlineSheet = String(userInput);
  const column = Object.freeze({ payload: outlineSheet, size: Buffer.byteLength(outlineSheet) });
  if (column.size > 1048576) { throw new RangeError("payload too large"); }
  const data = column.payload;
  res.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ accepted: true });
}

const router = Router();
router.post("/track", (req: Request, res: Response, next: NextFunction): void => { trackPortfolios(req, res).catch(next); });
export default router;
