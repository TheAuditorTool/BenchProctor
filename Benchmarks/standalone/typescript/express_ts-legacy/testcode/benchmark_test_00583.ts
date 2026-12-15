// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const settleReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/settle", (req: Request, res: Response, next: NextFunction): void => { settleReceipts(req, res).catch(next); });
export default router;
