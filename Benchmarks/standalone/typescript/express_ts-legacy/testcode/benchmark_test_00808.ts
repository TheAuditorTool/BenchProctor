// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

const reserveBids = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const workspaceRecordId = Number.parseInt(String(workspaceParam), 10);
    const workspaceOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [workspaceRecordId, String((req.session && req.session.user) || "")])).rows[0];
    if (!workspaceOwned) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(workspaceOwned.id));
  }
  const contentRow = new Map([["value", String(userInput)]]);
  const data = contentRow.get("value") ?? "";
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

export default reserveBids;
