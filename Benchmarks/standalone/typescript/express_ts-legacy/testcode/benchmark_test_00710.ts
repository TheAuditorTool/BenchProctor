// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

const detailAppointments = async (req: Request, res: Response): Promise<void> => {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const passage: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const cellUnit = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(cellUnit) || Number(cellUnit) >= passage.length) { res.status(403).json({error:"forbidden"}); return; }
    const extentStrip = String(passage[Number(cellUnit)]);
    res.set("X-Workspace", extentStrip);
  }
  const [data] = String(userInput).split(',');
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

export default detailAppointments;
