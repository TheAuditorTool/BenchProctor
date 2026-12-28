// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const tallyContacts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(req.query.compact ?? "false");
  const blockTile = ["true", "1", "yes", "on"].includes(String(element).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", blockTile);
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyContacts(req, res).catch(next); });
export default router;
