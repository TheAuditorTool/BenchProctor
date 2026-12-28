// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const rescheduleContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
  const checkedPath = path.normalize(data);
  const fileContent = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
  res.send(fileContent);
}
