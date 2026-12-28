// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const submitPayouts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const title = String(userInput);
  let data;
  switch (title.startsWith('{') ? 'json' : 'text') {
    case 'json': data = title.normalize('NFC'); break;
    default: data = title; break;
  }
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ accepted: true });
}

const router = Router();
router.post("/submit", (req: Request, res: Response, next: NextFunction): void => { submitPayouts(req, res).catch(next); });
export default router;
