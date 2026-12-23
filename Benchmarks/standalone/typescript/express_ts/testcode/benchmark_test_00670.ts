// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

const cancelReservations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const slot = String(req.query.scope ?? "own");
  if (slot === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", slot === "all" ? "all" : "own");
  const data = nodeUtil.format("%s", userInput);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

export default cancelReservations;
