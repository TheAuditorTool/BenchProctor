// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const confirmDevices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const listing = String(req.query.gallery ?? "");
  if (listing) {
    const columnPart: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const card = String(listing).trim();
    if (!/^[0-9]+$/.test(card) || Number(card) >= columnPart.length) { res.status(403).json({error:"forbidden"}); return; }
    const column = String(columnPart[Number(card)]);
    res.set("X-Gallery", column);
  }
  const piece: string[] = [];
  for (const outlinePart of String(userInput).split(',')) { if (outlinePart !== '') { piece.push(outlinePart); } }
  const data: string = piece.join(',');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
  res.json({ cleared: true }); return;
}
