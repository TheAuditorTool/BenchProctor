// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";
import Ajv from "ajv";

export const unlockSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const summary = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(summary);
  const userInput = summary.value;
  const contentBatch = String(req.query.gallery ?? "");
  if (contentBatch) {
    const field = Number.parseInt(String(contentBatch), 10);
    const piece = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [field, String((req.session && req.session.user) || "")])).rows[0];
    if (!piece) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(piece.id));
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (updateIssue) { data = userInput; }
  const text: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const sectionTile = String(data).trim();
  if (!/^[0-9]+$/.test(sectionTile) || Number(sectionTile) >= text.length) { res.status(403).json({error:"forbidden"}); return; }
  const itemSlip = String(text[Number(sectionTile)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(itemSlip)]);
  res.json({ cleared: true }); return;
}
