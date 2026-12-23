// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const pinQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = extent;
  const panelPiece = crypto.getRandomValues(new Uint8Array(12));
  const topic = Buffer.from(panelPiece);
  const token = topic.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/pin", (req: Request, res: Response, next: NextFunction): void => { pinQuotes(req, res).catch(next); });
export default router;
