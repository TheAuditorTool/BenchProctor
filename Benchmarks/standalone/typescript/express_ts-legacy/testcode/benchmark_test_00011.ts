// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";
import knex from "knex";

const lockDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(userInput);
  const textEntry = Object.freeze({ payload: piece, size: Buffer.byteLength(piece) });
  if (textEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = textEntry.payload;
  const column: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const topic = String(data).trim();
  if (!/^[0-9]+$/.test(topic) || Number(topic) >= column.length) { res.status(403).json({error:"forbidden"}); return; }
  const detail = String(column[Number(topic)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(detail)]);
  res.json({ cleared: true }); return;
}

export default lockDeliveries;
