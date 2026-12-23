// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const reserveLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = text.value;
  const blockPiece = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: quote, value: excerpt } = blockPiece.validate(data);
  if (quote) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(excerpt);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
