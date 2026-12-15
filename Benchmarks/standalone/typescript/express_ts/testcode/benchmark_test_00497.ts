// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const reconcileTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

export default reconcileTrips;
