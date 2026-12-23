// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const holdChannels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.payload as string) || "";
  const slot: string[] = [];
  for (const paragraphPart of String(userInput).split(',')) { if (paragraphPart !== '') { slot.push(paragraphPart); } }
  const data: string = slot.join(',');
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const field = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await field.initialize();
  await field.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
  res.json({ accepted: true });
}
