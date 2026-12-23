// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { Router } from "express";

const assignRosters = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const recordCount = parseInt(String(data), 10);
  const caption = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: caption.byteLength }); return;
}

const router = Router();
router.post("/assign", assignRosters);
export default router;
