// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import * as joi from "joi";
import knex from "knex";

const detailTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const detail = Number.parseInt(String(workspaceParam), 10);
    const remarkGroup = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [detail, String((req.session && req.session.user) || "")])).rows[0];
    if (!remarkGroup) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(remarkGroup.id));
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

export default detailTrips;
