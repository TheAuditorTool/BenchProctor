// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const submitEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const requested = parseInt(data, 10);
  const wrapped = requested + 1;
  if (!(wrapped >= -2147483648 && wrapped <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

const router = Router();
router.post("/submit", submitEvents);
export default router;
