// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const resumeProposals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const deliverField = (note: string): string => note.trim();
  const data: string = deliverField(userInput);
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

const router = Router();
router.post("/resume", resumeProposals);
export default router;
