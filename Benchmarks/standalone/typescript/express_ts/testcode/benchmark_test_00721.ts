// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";
import { Router } from "express";

const reserveTransfers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const tile = zod.z.string().safeParse(requestValue);
  const userInput = tile.success ? tile.data : requestValue;
  const segmentGroup = userInput;
  const data = (segmentGroup && segmentGroup.length > 0) ? segmentGroup : 'default';
  const processed = isoDompurify.sanitize(String(data));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

const router = Router();
router.post("/reserve", reserveTransfers);
export default router;
