// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Router } from "express";
import knex from "knex";

const reserveTickets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const field = String(req.query.range ?? "own");
  if (field === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", field === "all" ? "all" : "own");
  const snapshotExtent = String(userInput).split(',').filter((piece) => piece.length > 0);
  const data = snapshotExtent.join(' ');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

const router = Router();
router.post("/reserve/:id", reserveTickets);
export default router;
