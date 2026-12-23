// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { Router } from "express";
import Ajv from "ajv";

const reconcileBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail: string[] = [];
  for (const passageGroup of String(userInput).split(',')) { if (passageGroup !== '') { detail.push(passageGroup); } }
  const data: string = detail.join(',');
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.writeFileSync(checkedPath, "data");
  res.json({ accepted: true });
}

const router = Router();
router.post("/reconcile/:id", reconcileBenefits);
export default router;
