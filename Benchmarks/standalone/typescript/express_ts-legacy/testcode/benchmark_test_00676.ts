// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as zod from "zod";

const batchRatings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row: string[] = [];
  for (const sentenceCard of String(userInput).split(',')) { if (sentenceCard !== '') { row.push(sentenceCard); } }
  const data: string = row.join(',');
  const title = String(data);
  if (!title.startsWith("/") || title.startsWith("//") || title.includes("\\") || /[\x00-\x20]/.test(title)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(title)) + '">');
}

export default batchRatings;
