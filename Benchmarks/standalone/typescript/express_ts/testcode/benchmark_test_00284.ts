// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const pauseLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", detail);
  const clauseStrip: string = String(userInput);
  const record: string[] = [];
  let sample = 0;
  while (sample < clauseStrip.length) { record.push(clauseStrip.slice(sample, sample + 4096)); sample += 4096; }
  const data: string = record.join('');
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/pause", pauseLots);
export default router;
