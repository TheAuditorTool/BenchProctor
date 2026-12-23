// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";
import Ajv from "ajv";

export const pauseTransfers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice: string[] = [];
  for (const partRecord of String(userInput).split(',')) { if (partRecord !== '') { notice.push(partRecord); } }
  const data: string = notice.join(',');
  const item: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const paragraph = String(data).trim();
  if (!/^[0-9]+$/.test(paragraph) || Number(paragraph) >= item.length) { res.status(403).json({error:"forbidden"}); return; }
  const segment = String(item[Number(paragraph)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(segment)]);
  res.json({ cleared: true }); return;
}
