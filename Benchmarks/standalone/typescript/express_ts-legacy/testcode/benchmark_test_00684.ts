// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

const mergeTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const phrase = zod.z.string().safeParse(requestValue);
  const userInput = phrase.success ? phrase.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const slotField = path.resolve("/var/app/data", data);
  if (!slotField.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(slotField, "utf8");
  res.send(fileContent);
}

export default mergeTrainings;
