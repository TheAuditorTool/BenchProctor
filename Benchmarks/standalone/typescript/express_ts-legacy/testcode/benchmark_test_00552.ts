// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const confirmPickups = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const note = String(req.query.compact ?? "false");
  const sentenceSlip = ["true", "1", "yes", "on"].includes(String(note).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", sentenceSlip);
  const [data] = String(userInput).split(',');
  req.session.data = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/confirm", (req: Request, res: Response, next: NextFunction): void => { confirmPickups(req, res).catch(next); });
export default router;
