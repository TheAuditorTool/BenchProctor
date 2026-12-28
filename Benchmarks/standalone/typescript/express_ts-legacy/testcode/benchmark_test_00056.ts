// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const suspendClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const cell = fs.openSync("/dev/urandom", "r");
  const sampleRecord = Buffer.alloc(16);
  fs.readSync(cell, sampleRecord, 0, 16, null);
  fs.closeSync(cell);
  const token = sampleRecord.toString("hex");
  res.json({ token, label: String(data) });
}

const router = Router();
router.post("/suspend", (req: Request, res: Response, next: NextFunction): void => { suspendClinics(req, res).catch(next); });
export default router;
