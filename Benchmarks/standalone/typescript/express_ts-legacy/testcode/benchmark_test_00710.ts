// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const listContracts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const note: string = String(userInput);
  const passageColumn: string[] = [];
  let card = 0;
  while (card < note.length) { passageColumn.push(note.slice(card, card + 4096)); card += 4096; }
  const data: string = passageColumn.join('');
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
