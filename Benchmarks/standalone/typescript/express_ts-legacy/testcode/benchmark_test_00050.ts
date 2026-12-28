// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { NextFunction, Router } from "express";

const reschedulePortfolios = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = `${userInput}`;
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/reschedule", (req: Request, res: Response, next: NextFunction): void => { reschedulePortfolios(req, res).catch(next); });
export default router;
