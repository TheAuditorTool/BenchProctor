// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const duplicateReviews = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/duplicate", (req: Request, res: Response, next: NextFunction): void => { duplicateReviews(req, res).catch(next); });
export default router;
