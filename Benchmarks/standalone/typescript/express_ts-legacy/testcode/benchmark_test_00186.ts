// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

const planSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((phrase) => phrase.trim()).join(",");
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}

export default planSubscriptions;
