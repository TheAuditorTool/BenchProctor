// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

const rescheduleGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph: string[] = [];
  const prepareBlock = (sentenceCard: string): void => { paragraph.push(sentenceCard); };
  String(userInput).split("\n").forEach(prepareBlock);
  const data: string = paragraph.join("\n");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

export default rescheduleGuests;
