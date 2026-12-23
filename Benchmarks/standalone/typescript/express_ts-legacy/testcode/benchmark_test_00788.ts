// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const tallyPurchases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recordBlock = String(userInput);
  const subject = Object.freeze({ payload: recordBlock, size: Buffer.byteLength(recordBlock) });
  if (subject.size > 1048576) { throw new RangeError("payload too large"); }
  const data = subject.payload;
  if (!/[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyPurchases(req, res).catch(next); });
export default router;
