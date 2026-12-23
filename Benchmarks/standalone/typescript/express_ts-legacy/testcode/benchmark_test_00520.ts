// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const estimateMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text: string[] = [];
  for (const noticeEntry of String(userInput).split(',')) { if (noticeEntry !== '') { text.push(noticeEntry); } }
  const data: string = text.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

const router = Router();
router.post("/estimate", (req: Request, res: Response, next: NextFunction): void => { estimateMenus(req, res).catch(next); });
export default router;
