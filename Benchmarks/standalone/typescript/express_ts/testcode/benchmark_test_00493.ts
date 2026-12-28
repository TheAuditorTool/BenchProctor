// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

const detailSurveys = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((sheet) => sheet.length > 0)[0] ?? "";
  let noteExtent = "";
  try { noteExtent = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!noteExtent.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(noteExtent, "utf8");
  res.send(fileContent);
}

export default detailSurveys;
