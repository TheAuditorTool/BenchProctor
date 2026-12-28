// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const estimatePatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(userInput);
  let data;
  switch (phrase.startsWith('{') ? 'json' : 'text') {
    case 'json': data = phrase.normalize('NFC'); break;
    default: data = phrase; break;
  }
  const checkedPath = path.normalize(data);
  fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}

const router = Router();
router.post("/estimate", (req: Request, res: Response, next: NextFunction): void => { estimatePatients(req, res).catch(next); });
export default router;
