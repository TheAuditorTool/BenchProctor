// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const cancelPortfolios = async (req: Request, res: Response): Promise<void> => {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const card: string[] = [];
  for (const rowExtent of String(userInput).split(',')) { if (rowExtent !== '') { card.push(rowExtent); } }
  const data: string = card.join(',');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}
