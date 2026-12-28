// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { Router } from "express";

const trackLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tile: string[] = [];
  tile.push(String(userInput));
  const data = tile.join("");
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/track", trackLoans);
export default router;
