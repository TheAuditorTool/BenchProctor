// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const rankPeriods = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.payload as string) || "";
  const passage: string[] = [];
  for (const sampleSlip of String(userInput).split(',')) { if (sampleSlip !== '') { passage.push(sampleSlip); } }
  const data: string = passage.join(',');
  const piece = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await piece.initialize();
  await piece.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: data }).getRawMany();
  res.json({ accepted: true });
}
