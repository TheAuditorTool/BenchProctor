// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const extendReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const fingerprint = crypto.createHash("blake2b512").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/extend", (req: Request, res: Response, next: NextFunction): void => { extendReceipts(req, res).catch(next); });
export default router;
