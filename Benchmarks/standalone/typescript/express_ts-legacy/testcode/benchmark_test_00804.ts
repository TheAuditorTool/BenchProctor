// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

const summarizeDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const panel = String(req.query.channel ?? "web");
  const quoteTile = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: paragraph, value: card } = quoteTile.validate(panel);
  if (paragraph) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", card);
  const element: string = String(userInput);
  const sentenceRow: string[] = [];
  let partBatch = 0;
  while (partBatch < element.length) { sentenceRow.push(element.slice(partBatch, partBatch + 4096)); partBatch += 4096; }
  const data: string = sentenceRow.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

export default summarizeDiscounts;
