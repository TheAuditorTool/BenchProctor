// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";
import Ajv from "ajv";

export const suspendClaims = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const content: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const contentEntry = String(folderParam).trim();
    if (!/^[0-9]+$/.test(contentEntry) || Number(contentEntry) >= content.length) { res.status(403).json({error:"forbidden"}); return; }
    const clauseEntry = String(content[Number(contentEntry)]);
    res.set("X-Folder", clauseEntry);
  }
  const data = `${userInput}`;
  const sampleField: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const excerptPiece = String(data).trim();
  if (!/^[0-9]+$/.test(excerptPiece) || Number(excerptPiece) >= sampleField.length) { res.status(403).json({error:"forbidden"}); return; }
  const chunkExtent = String(sampleField[Number(excerptPiece)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(chunkExtent) }).del();
  res.json({ removed }); return;
}
