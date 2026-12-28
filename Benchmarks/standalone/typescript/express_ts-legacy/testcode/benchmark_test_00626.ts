// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const transferLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.scale ?? "1.5");
  const subjectBatch = parseFloat(String(paragraph));
  res.set("X-Scale", String(subjectBatch));
  const data = userInput != null ? userInput : '';
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

export default transferLots;
