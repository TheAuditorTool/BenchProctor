// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const priceRatings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const detail = String(req.query.include ?? "own");
  if (detail === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", detail === "all" ? "all" : "own");
  const captionLot: string[] = [];
  const resolveColumn = (sheet: string): void => { captionLot.push(sheet); };
  String(userInput).split("\n").forEach(resolveColumn);
  const data: string = captionLot.join("\n");
  const column: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const topic = String(data).trim();
  if (!/^[0-9]+$/.test(topic) || Number(topic) >= column.length) { res.status(403).json({error:"forbidden"}); return; }
  const stripPart = String(column[Number(topic)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(stripPart)])).rows[0];
  res.json({ document: doc || null }); return;
}
