// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const batchVouchers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const remark: string[] = [];
  const resolveRow = (subjectLeaf: string): void => { remark.push(subjectLeaf); };
  String(userInput).split("\n").forEach(resolveRow);
  const data: string = remark.join("\n");
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/batch", (req: Request, res: Response, next: NextFunction): void => { batchVouchers(req, res).catch(next); });
export default router;
