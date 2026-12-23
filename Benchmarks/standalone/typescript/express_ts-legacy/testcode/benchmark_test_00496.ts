// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const mergeBatches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const [data] = String(userInput).split(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

const router = Router();
router.post("/merge", (req: Request, res: Response, next: NextFunction): void => { mergeBatches(req, res).catch(next); });
export default router;
