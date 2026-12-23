// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import { createClient } from "redis";

const updateTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const summaryLine = String(req.query.archived ?? "false");
  const note = ["true", "1", "yes", "on"].includes(String(summaryLine).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", note);
  const prepareRow = (subject: string): string => subject.trim();
  const data: string = prepareRow(userInput);
  const fragmentPiece = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!fragmentPiece.success) { res.status(400).json({error:"invalid"}); return; }
  const card = fragmentPiece.data;
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(card));
  res.json({ accepted: true });
}

const router = Router();
router.post("/update", (req: Request, res: Response, next: NextFunction): void => { updateTrips(req, res).catch(next); });
export default router;
