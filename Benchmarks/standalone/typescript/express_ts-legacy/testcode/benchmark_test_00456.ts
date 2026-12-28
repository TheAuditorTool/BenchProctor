// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";
import knex from "knex";
import Ajv from "ajv";

const lockPortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const content = String(userInput).split(',').filter((phraseColumn) => phraseColumn.length > 0);
  const data = content.join(' ');
  const excerptCard: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const sheetPage = String(data).trim();
  if (!/^[0-9]+$/.test(sheetPage) || Number(sheetPage) >= excerptCard.length) { res.status(403).json({error:"forbidden"}); return; }
  const subjectBlock = String(excerptCard[Number(sheetPage)]);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(subjectBlock) }).del();
  res.json({ removed }); return;
}

const router = Router();
router.post("/lock", (req: Request, res: Response, next: NextFunction): void => { lockPortfolios(req, res).catch(next); });
export default router;
