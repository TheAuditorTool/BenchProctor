// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import * as joi from "joi";
import { Router } from "express";

const detailReturns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const element: string = String(userInput);
  const clauseUnit: string[] = [];
  let column = 0;
  while (column < element.length) { clauseUnit.push(element.slice(column, column + 4096)); column += 4096; }
  const data: string = clauseUnit.join('');
  const heading = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!heading.success) { res.status(400).json({error:"invalid"}); return; }
  const section = heading.data;
  const cell = String(section);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/detail", detailReturns);
export default router;
