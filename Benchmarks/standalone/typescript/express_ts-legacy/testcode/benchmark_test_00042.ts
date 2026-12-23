// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";
import knex from "knex";

const duplicateEnrollments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const piece: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const fragmentRow = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(fragmentRow) || Number(fragmentRow) >= piece.length) { res.status(403).json({error:"forbidden"}); return; }
    const card = String(piece[Number(fragmentRow)]);
    res.set("X-Workspace", card);
  }
  const data = String(userInput).split(",").map((sheet) => sheet.trim()).join(",");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

const router = Router();
router.post("/duplicate", (req: Request, res: Response, next: NextFunction): void => { duplicateEnrollments(req, res).catch(next); });
export default router;
