// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const createEvents = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const piece: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const stripRecord = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(stripRecord) || Number(stripRecord) >= piece.length) { res.status(403).json({error:"forbidden"}); return; }
    const sheet = String(piece[Number(stripRecord)]);
    res.set("X-Workspace", sheet);
  }
  const data = String(userInput).split(",").map((card) => card.trim()).join(",");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
  res.json({ removed }); return;
}
