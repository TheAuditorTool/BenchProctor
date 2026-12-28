// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";

export const listClaims = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage = new Map([["value", String(userInput)]]);
  const data = passage.get("value") ?? "";
  const detailTile: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const topic = String(data).trim();
  if (!/^[0-9]+$/.test(topic) || Number(topic) >= detailTile.length) { res.status(403).json({error:"forbidden"}); return; }
  const columnField = String(detailTile[Number(topic)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(columnField)])).rows[0];
  res.json({ document: doc || null }); return;
}
