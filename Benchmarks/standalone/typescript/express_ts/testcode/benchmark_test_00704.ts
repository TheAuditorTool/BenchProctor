// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const mergePortfolios = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const notice = String(req.query.workspace ?? "");
  if (notice) {
    const slotLot: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const slot = String(notice).trim();
    if (!/^[0-9]+$/.test(slot) || Number(slot) >= slotLot.length) { res.status(403).json({error:"forbidden"}); return; }
    const passage = String(slotLot[Number(slot)]);
    res.set("X-Workspace", passage);
  }
  const paragraph = String(userInput).split(',').filter((recordPart) => recordPart.length > 0);
  const data = paragraph.join(' ');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
  res.json({ removed }); return;
}
