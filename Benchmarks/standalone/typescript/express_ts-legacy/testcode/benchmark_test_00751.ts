// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const planProposals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const subject: string = String(userInput);
  const rowBatch: string[] = [];
  let note = 0;
  while (note < subject.length) { rowBatch.push(subject.slice(note, note + 4096)); note += 4096; }
  const data: string = rowBatch.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
