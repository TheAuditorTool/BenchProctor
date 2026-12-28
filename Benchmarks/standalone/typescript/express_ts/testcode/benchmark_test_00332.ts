// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { Router } from "express";

const reopenLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const recordField = fs.openSync("/dev/urandom", "r");
  const snapshotSheet = Buffer.alloc(16);
  fs.readSync(recordField, snapshotSheet, 0, 16, null);
  fs.closeSync(recordField);
  const token = snapshotSheet.toString("hex") + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/reopen", reopenLoans);
export default router;
