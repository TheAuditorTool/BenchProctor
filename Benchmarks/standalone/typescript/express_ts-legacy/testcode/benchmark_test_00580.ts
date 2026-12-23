// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const updateRatings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quote = String(userInput);
  let data;
  switch (quote.startsWith('{') ? 'json' : 'text') {
    case 'json': data = quote.normalize('NFC'); break;
    default: data = quote; break;
  }
  const fingerprint = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/update", (req: Request, res: Response, next: NextFunction): void => { updateRatings(req, res).catch(next); });
export default router;
