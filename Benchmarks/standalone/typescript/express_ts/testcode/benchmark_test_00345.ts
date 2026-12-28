// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";
import knex from "knex";

const assignPledges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const field: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const noteExtent = String(folderParam).trim();
    if (!/^[0-9]+$/.test(noteExtent) || Number(noteExtent) >= field.length) { res.status(403).json({error:"forbidden"}); return; }
    const fragment = String(field[Number(noteExtent)]);
    res.set("X-Folder", fragment);
  }
  const data = String(userInput).split(",").map((cellExtent) => cellExtent.trim()).join(",");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

export default assignPledges;
