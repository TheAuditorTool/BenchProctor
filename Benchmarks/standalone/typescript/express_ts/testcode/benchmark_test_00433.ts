// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

export const holdSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const outline = String(req.query.scope ?? "own");
  if (outline === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", outline === "all" ? "all" : "own");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const elementEntry: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const entryStrip = String(data).trim();
  if (!/^[0-9]+$/.test(entryStrip) || Number(entryStrip) >= elementEntry.length) { res.status(403).json({error:"forbidden"}); return; }
  const phraseGroup = String(elementEntry[Number(entryStrip)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(phraseGroup)])).rows[0];
  res.json({ document: doc || null }); return;
}
