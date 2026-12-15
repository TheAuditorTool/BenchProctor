// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { NextFunction, Router } from "express";

const duplicateAssets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.payload as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

const router = Router();
router.post("/duplicate", (req: Request, res: Response, next: NextFunction): void => { duplicateAssets(req, res).catch(next); });
export default router;
