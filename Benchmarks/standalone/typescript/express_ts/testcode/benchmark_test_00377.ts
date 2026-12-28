// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";
import Ajv from "ajv";

export const pinRegistrations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const text = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(text);
  const userInput = text.value;
  const topicColumn = String(req.query.gallery ?? "");
  if (topicColumn) {
    const fragment = Number.parseInt(String(topicColumn), 10);
    const piece = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [fragment, String((req.session && req.session.user) || "")])).rows[0];
    if (!piece) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(piece.id));
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (updateIssue) { data = userInput; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}
