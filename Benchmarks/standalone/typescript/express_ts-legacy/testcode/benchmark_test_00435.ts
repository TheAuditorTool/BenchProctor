// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

const suspendBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const column = String(req.query.gallery ?? "");
  if (column) {
    const rowExtent: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const card = String(column).trim();
    if (!/^[0-9]+$/.test(card) || Number(card) >= rowExtent.length) { res.status(403).json({error:"forbidden"}); return; }
    const sheet = String(rowExtent[Number(card)]);
    res.set("X-Gallery", sheet);
  }
  const listing: string[] = [];
  for (const sectionField of String(userInput).split(',')) { if (sectionField !== '') { listing.push(sectionField); } }
  const data: string = listing.join(',');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

export default suspendBenefits;
