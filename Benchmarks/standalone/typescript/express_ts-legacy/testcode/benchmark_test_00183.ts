// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const reconcileBatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { passage.push(token); } }
  const data: string = passage.join(',');
  const fragmentRow = String(data).slice(0, 8);
  const column = fs.openSync("/dev/urandom", "r");
  const cell = Buffer.alloc(4);
  fs.readSync(column, cell, 0, 4, null);
  fs.closeSync(column);
  const code = 100000 + (cell.readUInt32BE(0) % 900000);
  res.json({ code, label: fragmentRow }); return;
}
