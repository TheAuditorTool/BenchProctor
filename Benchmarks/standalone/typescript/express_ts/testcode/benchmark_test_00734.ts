// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const archivePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const note = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = note;
  const requested = parseInt(data, 10);
  const noticeLeaf = (requested + 1) | 0;
  const buf = Buffer.alloc(noticeLeaf);
  res.json({ allocated: buf.length }); return;
}

const router = Router();
router.post("/archive", archivePrescriptions);
export default router;
