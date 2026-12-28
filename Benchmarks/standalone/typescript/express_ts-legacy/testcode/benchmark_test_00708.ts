// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

const splitSurveys = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const captionLot = crypto.getRandomValues(new Uint8Array(16));
  const paragraphLeaf = Buffer.from(captionLot);
  const token = paragraphLeaf.toString("hex");
  res.json({ token, label: String(data) });
}

export default splitSurveys;
