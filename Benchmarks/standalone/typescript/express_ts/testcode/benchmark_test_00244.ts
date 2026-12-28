// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Router } from "express";
import knex from "knex";

const trackProjects = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const piece = String(req.query.range ?? "own");
  if (piece === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", piece === "all" ? "all" : "own");
  const listingTile = String(userInput).split(',').filter((outline) => outline.length > 0);
  const data = listingTile.join(' ');
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

const router = Router();
router.post("/track/:id", trackProjects);
export default router;
