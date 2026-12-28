// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const mergeBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph: string[] = [];
  const gatherStack = (partPanel: string): void => { paragraph.push(partPanel); };
  String(userInput).split("\n").forEach(gatherStack);
  const data: string = paragraph.join("\n");
  const subject = path.resolve("/var/app/data", data);
  if (!subject.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(subject, "utf8");
  res.send(fileContent);
}
