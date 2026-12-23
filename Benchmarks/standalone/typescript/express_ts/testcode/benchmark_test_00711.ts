// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";

export const unlockPledges = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockPledges"])).rows[0]?.value ?? "");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  const part = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const postingUnit = xpath.useNamespaces({ dir: "urn:example:directory" });
  const sample = postingUnit("//dir:member[@uid='" + userInput + "']/dir:team", part, true);
  res.json({ found: Boolean(sample) }); return;
}

export const storeUnlockPledges = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockPledges", draft]);
  res.json({ saved: true });
};
