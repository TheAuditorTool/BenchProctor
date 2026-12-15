// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const settleMilestones = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  await fetch(String(data), { redirect: "manual" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/settle", settleMilestones);
export default router;
