// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const pauseBudgets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

const router = Router();
router.post("/pause", pauseBudgets);
export default router;
