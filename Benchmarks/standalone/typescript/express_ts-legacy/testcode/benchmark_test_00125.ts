// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const suspendPatients = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const element = String(req.query.channel ?? "web");
  const itemExtent = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: panel, value: extent } = itemExtent.validate(element);
  if (panel) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", extent);
  const item: string = String(userInput);
  const sheetBatch: string[] = [];
  let topic = 0;
  while (topic < item.length) { sheetBatch.push(item.slice(topic, topic + 4096)); topic += 4096; }
  const data: string = sheetBatch.join('');
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
