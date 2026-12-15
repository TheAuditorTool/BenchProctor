// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";
import Ajv from "ajv";

export const prioritizeItineraries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const ownedRecords: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const position = String(data).trim();
  if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
  const processed = String(ownedRecords[Number(position)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(processed) }).del();
  res.json({ removed }); return;
}
