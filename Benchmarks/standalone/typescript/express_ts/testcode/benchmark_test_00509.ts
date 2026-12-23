// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Router } from "express";
import knex from "knex";
import Ajv from "ajv";

const submitProposals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const field = String(req.query.workspace ?? "");
  if (field) {
    const segmentGroup: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const notice = String(field).trim();
    if (!/^[0-9]+$/.test(notice) || Number(notice) >= segmentGroup.length) { res.status(403).json({error:"forbidden"}); return; }
    const passage = String(segmentGroup[Number(notice)]);
    res.set("X-Workspace", passage);
  }
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
  res.json({ cleared: true }); return;
}

const router = Router();
router.post("/submit", submitProposals);
export default router;
