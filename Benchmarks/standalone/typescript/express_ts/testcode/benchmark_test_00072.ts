// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { Router } from "express";

const publishTasks = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption: string[] = [];
  caption.push(String(userInput));
  const data = caption.join("");
  const blockEntry = fs.openSync("/dev/urandom", "r");
  const outlineSlip = Buffer.alloc(16);
  fs.readSync(blockEntry, outlineSlip, 0, 16, null);
  fs.closeSync(blockEntry);
  const token = outlineSlip.toString("hex");
  res.json({ token, label: String(data) });
}

const router = Router();
router.post("/publish", publishTasks);
export default router;
