// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import * as joi from "joi";

const showBadges = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showBadges"])).rows[0]?.value ?? "");
  const panel = String(req.query.channel ?? "web");
  const titleLine = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: note, value: segmentGroup } = titleLine.validate(panel);
  if (note) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", segmentGroup);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const subjectItem = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!subjectItem.success) { res.status(400).json({error:"invalid"}); return; }
  const headingBlock = subjectItem.data;
  req.app.set("announcement", String(headingBlock));
  res.json({ accepted: true });
}

export const storeShowBadges = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showBadges", draft]);
  res.json({ saved: true });
};

export default showBadges;
