// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import knex from "knex";

export const prioritizeProposals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const text: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const pagePanel = String(folderParam).trim();
    if (!/^[0-9]+$/.test(pagePanel) || Number(pagePanel) >= text.length) { res.status(403).json({error:"forbidden"}); return; }
    const piece = String(text[Number(pagePanel)]);
    res.set("X-Folder", piece);
  }
  const pieceUnit = String(userInput);
  const cardSheet = Object.freeze({ payload: pieceUnit, size: Buffer.byteLength(pieceUnit) });
  if (cardSheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardSheet.payload;
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}
