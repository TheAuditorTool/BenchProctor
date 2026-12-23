// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { Router } from "express";
import Ajv from "ajv";

const archiveAgreements = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const summary = JSON.parse(data);
  nodeSerialize.serialize(summary);
  res.json({ accepted: true });
}

const router = Router();
router.post("/archive", archiveAgreements);
export default router;
