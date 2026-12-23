// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const pinCustomers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const detail = String(req.query.include ?? "own");
  if (detail === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", detail === "all" ? "all" : "own");
  const paragraphBatch: string[] = [];
  const gatherStack = (piece: string): void => { paragraphBatch.push(piece); };
  String(userInput).split("\n").forEach(gatherStack);
  const data: string = paragraphBatch.join("\n");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}
