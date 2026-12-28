// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import knex from "knex";

export const tallyLeases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const summary = Number.parseInt(String(workspaceParam), 10);
    const slotLot = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [summary, String((req.session && req.session.user) || "")])).rows[0];
    if (!slotLot) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(slotLot.id));
  }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(userInput) }).del();
  res.json({ removed }); return;
}
