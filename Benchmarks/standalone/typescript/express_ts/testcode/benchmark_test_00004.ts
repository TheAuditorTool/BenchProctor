// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const summarizePeriods = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const element = String(req.query.format ?? "short");
  const postingStrip = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: heading, value: fieldBlock } = postingStrip.validate(element);
  if (heading) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", fieldBlock);
  function arrangeRow(portionBlock: string): string { return portionBlock.normalize("NFC"); }
  const data: string = arrangeRow(userInput);
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}
