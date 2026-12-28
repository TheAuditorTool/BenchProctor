// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

const holdCustomers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const block: string[] = [];
  for (const paragraphField of String(userInput).split(',')) { if (paragraphField !== '') { block.push(paragraphField); } }
  const data: string = block.join(',');
  const column = String(data);
  if (!column.startsWith("/") || column.startsWith("//") || column.includes("\\") || /[\x00-\x20]/.test(column)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(column)) + '">');
}

export default holdCustomers;
