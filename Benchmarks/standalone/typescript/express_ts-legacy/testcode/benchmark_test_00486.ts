// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const confirmEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const stripPart = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(stripPart))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", stripPart);
  const data = `${userInput}`;
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/confirm", (req: Request, res: Response, next: NextFunction): void => { confirmEstimates(req, res).catch(next); });
export default router;
