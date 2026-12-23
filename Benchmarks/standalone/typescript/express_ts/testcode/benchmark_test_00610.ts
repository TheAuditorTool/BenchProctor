// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const unlockEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(remark)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", remark);
  const deriveSlip = (cardSheet: string): string => cardSheet.trim();
  const data: string = deriveSlip(userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ accepted: true });
}
