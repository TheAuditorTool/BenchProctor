// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";
import Ajv from "ajv";

export const showCourses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const cellLeaf = Number.parseInt(String(folderParam), 10);
    const clausePage = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [cellLeaf, String((req.session && req.session.user) || "")])).rows[0];
    if (!clausePage) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(clausePage.id));
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
  res.json({ cleared: true }); return;
}
