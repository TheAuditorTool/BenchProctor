// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const reconcilePrices = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body.variables?.input) as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/reconcile", (req: Request, res: Response, next: NextFunction): void => { reconcilePrices(req, res).catch(next); });
export default router;
