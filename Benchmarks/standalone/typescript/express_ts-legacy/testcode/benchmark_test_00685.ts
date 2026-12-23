// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const lockUnits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting: string = String(userInput);
  const portionPage: string[] = [];
  let content = 0;
  while (content < posting.length) { portionPage.push(posting.slice(content, content + 4096)); content += 4096; }
  const data: string = portionPage.join('');
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/lock", (req: Request, res: Response, next: NextFunction): void => { lockUnits(req, res).catch(next); });
export default router;
