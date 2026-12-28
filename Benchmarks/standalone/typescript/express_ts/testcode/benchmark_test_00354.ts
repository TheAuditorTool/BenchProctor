// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { Router } from "express";
import Ajv from "ajv";

const trackBids = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((textBatch) => textBatch.trim()).join(",");
  const blockCard = JSON.parse(data);
  nodeSerialize.serialize(blockCard);
  res.json({ accepted: true });
}

const router = Router();
router.post("/track", trackBids);
export default router;
