// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

const updateMilestones = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = userInput;
  const data = (page && page.length > 0) ? page : 'default';
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}

export default updateMilestones;
