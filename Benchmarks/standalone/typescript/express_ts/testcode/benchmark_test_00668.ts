// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { Router } from "express";
import Ajv from "ajv";

const unlockExpenses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const deriveLeaf = (chunk: string): string => chunk.trim();
  const data: string = deriveLeaf(userInput);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ accepted: true });
}

const router = Router();
router.post("/unlock", unlockExpenses);
export default router;
