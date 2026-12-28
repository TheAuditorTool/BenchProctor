// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";
import knex from "knex";

const showPackages = async (req: Request, res: Response): Promise<void> => {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const topic: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const elementSlip = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(elementSlip) || Number(elementSlip) >= topic.length) { res.status(403).json({error:"forbidden"}); return; }
    const notice = String(topic[Number(elementSlip)]);
    res.set("X-Workspace", notice);
  }
  const [data] = String(userInput).split(',');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

const router = Router();
router.post("/show", (req: Request, res: Response, next: NextFunction): void => { showPackages(req, res).catch(next); });
export default router;
