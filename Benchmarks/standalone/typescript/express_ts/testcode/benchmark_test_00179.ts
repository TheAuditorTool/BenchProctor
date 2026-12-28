// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Sequelize } from "sequelize";

export const rescheduleOrders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.payload as string) || "";
  const block: string[] = [];
  for (const draftCard of String(userInput).split(',')) { if (draftCard !== '') { block.push(draftCard); } }
  const data: string = block.join(',');
  const teamParam = String(req.query.team ?? "none");
  const posting = new Sequelize("sqlite::memory:", { logging: false });
  const teamFound = await posting.query("SELECT * FROM users ORDER BY " + posting.getQueryInterface().quoteIdentifier(String(teamParam)));
  res.set("X-Team", Object.keys(teamFound ?? {}).length > 0 ? "listed" : "new");
  await posting.query("SELECT * FROM users ORDER BY " + posting.getQueryInterface().quoteIdentifier(String(data)));
  res.json({ accepted: true });
}
