// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const notifyAccounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifyAccounts(req, res).catch(next); });
export default router;
