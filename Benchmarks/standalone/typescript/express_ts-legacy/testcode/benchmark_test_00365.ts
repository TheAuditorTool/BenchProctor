// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const activateInspections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const quote: string[] = [];
  quote.push(String(userInput));
  const data = quote.join("");
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/activate/:id", (req: Request, res: Response, next: NextFunction): void => { activateInspections(req, res).catch(next); });
export default router;
