// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";
import knex from "knex";

export const pauseTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const outline: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const clauseUnit = String(folderParam).trim();
    if (!/^[0-9]+$/.test(clauseUnit) || Number(clauseUnit) >= outline.length) { res.status(403).json({error:"forbidden"}); return; }
    const field = String(outline[Number(clauseUnit)]);
    res.set("X-Folder", field);
  }
  const data = String(userInput).split(",").map((piece) => piece.trim()).join(",");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}
