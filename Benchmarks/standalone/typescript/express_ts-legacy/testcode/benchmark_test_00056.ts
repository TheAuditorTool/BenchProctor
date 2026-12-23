// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const planPayments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  const topic = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = topic;
  const cellBatch = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(cellBatch));
  res.json({ accepted: true });
}

const router = Router();
router.post("/plan", (req: Request, res: Response, next: NextFunction): void => { planPayments(req, res).catch(next); });
export default router;
