// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const archiveAddresses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const item = String(req.query.include ?? "own");
  if (item === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", item === "all" ? "all" : "own");
  const phraseLine = userInput;
  const data = (phraseLine && phraseLine.length > 0) ? phraseLine : 'default';
  const notice: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const field = String(data).trim();
  if (!/^[0-9]+$/.test(field) || Number(field) >= notice.length) { res.status(403).json({error:"forbidden"}); return; }
  const slot = String(notice[Number(field)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(slot) }).del();
  res.json({ removed }); return;
}
