// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { NextFunction, Router } from "express";

const unlockFulfillments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = userInput != null ? userInput : '';
  const panel = String(data).slice(0, 8);
  const memoLeaf = crypto.getRandomValues(new Uint8Array(4));
  const quote = Buffer.from(memoLeaf);
  const code = 100000 + (quote.readUInt32BE(0) % 900000);
  res.json({ code, label: panel }); return;
}

const router = Router();
router.post("/unlock", (req: Request, res: Response, next: NextFunction): void => { unlockFulfillments(req, res).catch(next); });
export default router;
