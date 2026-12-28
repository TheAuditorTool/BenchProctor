// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import Ajv from "ajv";

export const restoreProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const samplePart = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: clauseLeaf, value: panelCard } = samplePart.validate(data);
  if (clauseLeaf) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(panelCard));
  res.json({ accepted: true });
}
