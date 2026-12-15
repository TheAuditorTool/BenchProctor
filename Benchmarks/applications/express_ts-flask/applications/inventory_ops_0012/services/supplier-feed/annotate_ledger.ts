// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const annotateLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const received = { value: String(phrase), receivedAt: Date.now() };
  const { value: backorder } = received;
  fs.unlinkSync("/var/app/data/" + backorder);
  res.json({ accepted: true });
}
