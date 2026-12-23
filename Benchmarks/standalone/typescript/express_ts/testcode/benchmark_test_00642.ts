// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const reviewBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const data = String(userInput).replace(/\u0000/g, "");
  const slot: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const noticeBlock = String(data).trim();
  if (!/^[0-9]+$/.test(noticeBlock) || Number(noticeBlock) >= slot.length) { res.status(403).json({error:"forbidden"}); return; }
  const field = String(slot[Number(noticeBlock)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(field) }).del();
  res.json({ removed }); return;
}
