// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const batchTasks = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const sheet = String(req.query.gallery ?? "");
  if (sheet) {
    const notePage = Number.parseInt(String(sheet), 10);
    const detail = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [notePage, String((req.session && req.session.user) || "")])).rows[0];
    if (!detail) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(detail.id));
  }
  const data = `${userInput}`;
  const column: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const listing = String(data).trim();
  if (!/^[0-9]+$/.test(listing) || Number(listing) >= column.length) { res.status(403).json({error:"forbidden"}); return; }
  const sampleRecord = String(column[Number(listing)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(sampleRecord) }).del();
  res.json({ removed }); return;
}
