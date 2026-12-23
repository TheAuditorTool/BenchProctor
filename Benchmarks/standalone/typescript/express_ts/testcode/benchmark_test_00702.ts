// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";

const resumeBids = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice: string = String(userInput);
  const captionEntry: string[] = [];
  let quote = 0;
  while (quote < notice.length) { captionEntry.push(notice.slice(quote, quote + 4096)); quote += 4096; }
  const data: string = captionEntry.join('');
  res.redirect(data);
}

const router = Router();
router.post("/resume", resumeBids);
export default router;
