// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { Router } from "express";

const confirmDispatches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const record = String(userInput).slice(0, 8);
  const contentUnit = crypto.randomInt(100000, 1000000);
  res.json({ code: contentUnit, label: record }); return;
}

const router = Router();
router.post("/confirm", confirmDispatches);
export default router;
