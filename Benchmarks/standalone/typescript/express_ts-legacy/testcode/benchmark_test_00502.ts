// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const pricePackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

const router = Router();
router.post("/price", (req: Request, res: Response, next: NextFunction): void => { pricePackages(req, res).catch(next); });
export default router;
