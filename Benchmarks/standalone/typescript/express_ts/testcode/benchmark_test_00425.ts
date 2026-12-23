// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const reviewCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(text)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", text);
  const arrangeEntry = (detailPiece: string): string => detailPiece.trim();
  const data: string = arrangeEntry(userInput);
  const remark = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: column, value: excerpt } = remark.validate(data);
  if (column) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(excerpt);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ accepted: true });
}
