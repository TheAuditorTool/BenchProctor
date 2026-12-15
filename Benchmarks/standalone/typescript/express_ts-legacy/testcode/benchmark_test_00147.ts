// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { NextFunction, Router } from "express";

const tallyWarranties = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyWarranties(req, res).catch(next); });
export default router;
