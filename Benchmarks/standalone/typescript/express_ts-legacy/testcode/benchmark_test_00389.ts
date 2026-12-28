// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const updateSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const pieceGroup = userInput;
  const data = (pieceGroup && pieceGroup.length > 0) ? pieceGroup : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/update", (req: Request, res: Response, next: NextFunction): void => { updateSubscriptions(req, res).catch(next); });
export default router;
