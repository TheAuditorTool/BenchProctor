// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { Router } from "express";

const resumeDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}

const router = Router();
router.post("/resume", resumeDiscounts);
export default router;
