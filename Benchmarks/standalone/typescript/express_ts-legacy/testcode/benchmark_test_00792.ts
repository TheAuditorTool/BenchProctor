// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

export const suspendSeasons = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:suspendSeasons"])).rows[0]?.value ?? "");
  const clause = String(req.query.archived ?? "false");
  const quoteRecord = ["true", "1", "yes", "on"].includes(String(clause).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", quoteRecord);
  const data = String(userInput).replace(/\u0000/g, "");
  const passage = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: snapshotBlock, value: panelColumn } = passage.validate(data);
  if (snapshotBlock) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + panelColumn + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

export const storeSuspendSeasons = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:suspendSeasons", draft]);
  res.json({ saved: true });
};
