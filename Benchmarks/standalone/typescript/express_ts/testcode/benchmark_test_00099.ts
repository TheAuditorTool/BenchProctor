// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { Router } from "express";

const duplicateItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const fingerprint = crypto.hash("sha256", String(data));
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/duplicate", duplicateItineraries);
export default router;
