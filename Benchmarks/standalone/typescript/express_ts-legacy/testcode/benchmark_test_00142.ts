// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const notifyPickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = chunk.value;
  const requested = parseInt(data, 10);
  const rowUnit = (requested + 1) | 0;
  const buf = Buffer.alloc(rowUnit);
  res.json({ allocated: buf.length }); return;
}

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifyPickups(req, res).catch(next); });
export default router;
