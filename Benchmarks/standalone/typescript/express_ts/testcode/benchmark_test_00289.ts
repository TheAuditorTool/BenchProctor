// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { Router } from "express";

const submitWarehouses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}

const router = Router();
router.post("/submit", submitWarehouses);
export default router;
