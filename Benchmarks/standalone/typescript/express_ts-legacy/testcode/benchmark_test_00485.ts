// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const activateRatings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
