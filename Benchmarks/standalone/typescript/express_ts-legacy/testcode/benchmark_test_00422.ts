// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const lockDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const topic = zod.z.string().safeParse(requestValue);
  const userInput = topic.success ? topic.data : requestValue;
  const data = `${userInput}`;
  const subjectPage = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(subjectPage) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/lock/:id", (req: Request, res: Response, next: NextFunction): void => { lockDeliveries(req, res).catch(next); });
export default router;
