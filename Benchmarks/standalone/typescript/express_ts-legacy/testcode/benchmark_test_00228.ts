// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const publishOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = String(req.query.compact ?? "false");
  const tileStack = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", tileStack);
  const topic = parseFloat(String(userInput));
  process.stderr.write("user action: " + String(topic) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/publish", (req: Request, res: Response, next: NextFunction): void => { publishOrders(req, res).catch(next); });
export default router;
