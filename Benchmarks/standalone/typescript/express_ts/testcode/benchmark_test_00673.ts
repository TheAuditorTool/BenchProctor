// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { Router } from "express";

const settleTickets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const fragment = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: fragment.byteLength }); return;
}

const router = Router();
router.post("/settle", settleTickets);
export default router;
