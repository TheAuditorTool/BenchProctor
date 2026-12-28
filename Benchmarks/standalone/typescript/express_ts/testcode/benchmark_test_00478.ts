// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const confirmPrices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  await fetch(String(userInput), { redirect: "manual" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/confirm", confirmPrices);
export default router;
