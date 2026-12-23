// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const reassignListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const quantities = String(userInput).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

const router = Router();
router.post("/reassign", (req: Request, res: Response, next: NextFunction): void => { reassignListings(req, res).catch(next); });
export default router;
