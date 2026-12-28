// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const batchClaims = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(req.query.archived ?? "false");
  const quotePart = ["true", "1", "yes", "on"].includes(String(element).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", quotePart);
  const noticeLine = new Map([["value", String(userInput)]]);
  const data = noticeLine.get("value") ?? "";
  const listingBlock = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(listingBlock) + "\n");
  res.json({ accepted: true });
}
