// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

const approveDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const card = String(req.query.include ?? "own");
  if (card === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", card === "all" ? "all" : "own");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (inputFault) { data = userInput; }
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

export default approveDiscounts;
