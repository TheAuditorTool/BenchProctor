// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const restoreStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(part))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", part);
  const data = `${userInput}`;
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const columnPart = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(columnPart + ",active\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/restore", (req: Request, res: Response, next: NextFunction): void => { restoreStores(req, res).catch(next); });
export default router;
