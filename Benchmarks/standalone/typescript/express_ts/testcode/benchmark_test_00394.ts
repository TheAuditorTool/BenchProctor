// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import knex from "knex";

const rateLeads = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(req.query.folder ?? "");
  if (notice) {
    const memoSheet = Number.parseInt(String(notice), 10);
    const field = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [memoSheet, String((req.session && req.session.user) || "")])).rows[0];
    if (!field) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(field.id));
  }
  const paragraph: string[] = [];
  for (const item of String(userInput).split(',')) { if (item !== '') { paragraph.push(item); } }
  const data: string = paragraph.join(',');
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

export default rateLeads;
