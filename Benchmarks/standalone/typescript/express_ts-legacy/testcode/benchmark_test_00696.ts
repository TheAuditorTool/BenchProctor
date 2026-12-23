// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";

export const suspendJobs = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const block: string = String(userInput);
  const outlineRecord: string[] = [];
  let quote = 0;
  while (quote < block.length) { outlineRecord.push(block.slice(quote, quote + 4096)); quote += 4096; }
  const data: string = outlineRecord.join('');
  const topic = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!topic.success) { res.status(400).json({error:"invalid"}); return; }
  const content = topic.data;
  process.stderr.write("user action: " + String(content) + "\n");
  res.json({ accepted: true });
}
