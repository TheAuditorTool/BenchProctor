// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const transferTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _record = JSON.parse(userInput);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}

const router = Router();
router.post("/transfer", (req: Request, res: Response, next: NextFunction): void => { transferTickets(req, res).catch(next); });
export default router;
