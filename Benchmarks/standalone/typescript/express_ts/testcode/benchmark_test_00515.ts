// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Router } from "express";
import knex from "knex";

const rateSurveys = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const paragraph = String(req.query.workspace ?? "");
  if (paragraph) {
    const listingPart: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const notice = String(paragraph).trim();
    if (!/^[0-9]+$/.test(notice) || Number(notice) >= listingPart.length) { res.status(403).json({error:"forbidden"}); return; }
    const passage = String(listingPart[Number(notice)]);
    res.set("X-Workspace", passage);
  }
  const item = String(userInput).split(',').filter((elementCard) => elementCard.length > 0);
  const data = item.join(' ');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

const router = Router();
router.post("/rate", rateSurveys);
export default router;
