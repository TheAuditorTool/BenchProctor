// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const summarizeSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/summarize", (req: Request, res: Response, next: NextFunction): void => { summarizeSubscriptions(req, res).catch(next); });
export default router;
