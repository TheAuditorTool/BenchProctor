// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const splitInvoices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const data = userInput != null ? userInput : '';
  const headingItem: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const stripLot = String(data).trim();
  if (!/^[0-9]+$/.test(stripLot) || Number(stripLot) >= headingItem.length) { res.status(403).json({error:"forbidden"}); return; }
  const noticeBlock = String(headingItem[Number(stripLot)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(noticeBlock) }).del();
  res.json({ removed }); return;
}
