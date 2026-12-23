// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const reassignArticles = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const fragment = String(req.query.scale ?? "1.5");
  const phraseStack = parseFloat(String(fragment));
  res.set("X-Scale", String(phraseStack));
  const data = `${userInput}`;
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/reassign", (req: Request, res: Response, next: NextFunction): void => { reassignArticles(req, res).catch(next); });
export default router;
